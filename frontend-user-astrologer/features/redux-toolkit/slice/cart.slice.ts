import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import AxiosInstance from "@/services/axios/axiosInstance";
import { endPoints } from "@/services/endpoints/endpoints";
import type { BasketEntry, Gemstone } from "@/features/typescript/catalog.type";

const STORAGE_KEY = "astrogati-cart";
type CartState = { entries: BasketEntry[]; loading: boolean };
const initialState: CartState = { entries: [], loading: false };

function readGuestCart(): BasketEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? (value as BasketEntry[]) : [];
  } catch {
    return [];
  }
}

function unpackCart(value: unknown): BasketEntry[] {
  const root = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  const data =
    root.data && typeof root.data === "object" ? (root.data as Record<string, unknown>) : root;
  const rows = Array.isArray(data.items)
    ? data.items
    : Array.isArray(data.cart)
      ? data.cart
      : Array.isArray(root.data)
        ? root.data
        : [];
  return rows
    .map((row: unknown): BasketEntry | null => {
      const item = row && typeof row === "object" ? (row as Record<string, unknown>) : {};
      const product = (item.gemstone ?? item.product ?? item.gemstoneId) as
        | Record<string, unknown>
        | undefined;
      if (!product || typeof product !== "object") return null;
      const price = Number(product.price ?? product.sellingPrice ?? 0);
      const gemstone: Gemstone = {
        id: String(product.id ?? product._id ?? item.gemstoneId ?? item.productId ?? ""),
        name: String(product.name ?? product.title ?? "Gemstone"),
        category: String(product.category ?? product.type ?? "Gemstone"),
        image:
          typeof (product.image ?? product.imageUrl) === "string"
            ? String(product.image ?? product.imageUrl)
            : product.image &&
                typeof product.image === "object" &&
                typeof (product.image as Record<string, unknown>).url === "string"
              ? String((product.image as Record<string, unknown>).url)
              : null,
        price,
        mrp: Number(product.mrp ?? product.originalPrice ?? price),
        rating: Number(product.rating ?? 0),
      };
      return gemstone.id
        ? {
            gemstone,
            quantity: Math.max(1, Number(item.quantity ?? 1)),
            cartItemId: typeof item._id === "string" ? item._id : undefined,
          }
        : null;
    })
    .filter((entry): entry is BasketEntry => Boolean(entry));
}

export const fetchCart = createAsyncThunk("cart/fetch", async () => {
  const response = await AxiosInstance.get(endPoints.userCart.getCart);
  return unpackCart(response.data);
});

export const syncGuestCart = createAsyncThunk("cart/syncGuest", async (_, { dispatch }) => {
  const entries = readGuestCart();
  for (const entry of entries) {
    await AxiosInstance.post(endPoints.userCart.addToCart, {
      gemstoneId: entry.gemstone.id,
      quantity: entry.quantity,
    });
  }
  if (typeof window !== "undefined") localStorage.removeItem(STORAGE_KEY);
  return dispatch(fetchCart()).unwrap();
});

export const addCartItem = createAsyncThunk<
  { guest: true; gemstone: Gemstone } | { guest: false; entries: BasketEntry[] },
  Gemstone,
  { state: { auth: { token?: string | null; user?: unknown } } }
>("cart/add", async (gemstone, { getState }) => {
  const state = getState();
  if (!state.auth.token && !state.auth.user) return { guest: true as const, gemstone };
  await AxiosInstance.post(endPoints.userCart.addToCart, { gemstoneId: gemstone.id, quantity: 1 });
  return {
    guest: false as const,
    entries: await AxiosInstance.get(endPoints.userCart.getCart).then((response) =>
      unpackCart(response.data),
    ),
  };
});

export const removeCartItem = createAsyncThunk("cart/remove", async (cartItemId: string) => {
  await AxiosInstance.delete(endPoints.userCart.removeCartItem(cartItemId));
  return cartItemId;
});

export const updateCartItem = createAsyncThunk<
  { id: string; quantity: number },
  { id: string; quantity: number }
>("cart/update", async ({ id, quantity }) => {
  if (quantity <= 0) await AxiosInstance.delete(endPoints.userCart.removeCartItem(id));
  else await AxiosInstance.patch(endPoints.userCart.updateCart(id), { quantity });
  return { id, quantity };
});

export const clearCart = createAsyncThunk("cart/clear", async () => {
  await AxiosInstance.delete(endPoints.userCart.clearCart);
});

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateGuestCart(state) {
      state.entries = readGuestCart();
    },
    removeGuestItem(state, action: { payload: string }) {
      state.entries = state.entries.filter((entry) => entry.gemstone.id !== action.payload);
      if (typeof window !== "undefined")
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(state.entries.map((entry) => ({ ...entry, isGuest: true }))),
        );
    },
    updateGuestItem(state, action: { payload: { id: string; quantity: number } }) {
      state.entries = state.entries.flatMap((entry) =>
        entry.gemstone.id !== action.payload.id
          ? [entry]
          : action.payload.quantity > 0
            ? [{ ...entry, quantity: action.payload.quantity }]
            : [],
      );
      if (typeof window !== "undefined")
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(state.entries.map((entry) => ({ ...entry, isGuest: true }))),
        );
    },
    clearGuestCart(state) {
      state.entries = [];
      if (typeof window !== "undefined") localStorage.removeItem(STORAGE_KEY);
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload;
      })
      .addCase(fetchCart.rejected, (state) => {
        state.loading = false;
      })
      .addCase(syncGuestCart.fulfilled, (state, action) => {
        state.entries = action.payload;
      })
      .addCase(addCartItem.fulfilled, (state, action) => {
        const payload = action.payload;
        if (payload.guest === true) {
          const entry = state.entries.find((item) => item.gemstone.id === payload.gemstone.id);
          state.entries = entry
            ? state.entries.map((item) =>
                item.gemstone.id === payload.gemstone.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              )
            : [...state.entries, { gemstone: payload.gemstone, quantity: 1 }];
          if (typeof window !== "undefined")
            localStorage.setItem(
              STORAGE_KEY,
              JSON.stringify(state.entries.map((item) => ({ ...item, isGuest: true }))),
            );
        } else state.entries = payload.entries;
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.entries = state.entries.filter(
          (item) => item.cartItemId !== action.payload && item.gemstone.id !== action.payload,
        );
      });
    builder
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.entries = state.entries.flatMap((entry) =>
          entry.cartItemId !== action.payload.id && entry.gemstone.id !== action.payload.id
            ? [entry]
            : action.payload.quantity > 0
              ? [{ ...entry, quantity: action.payload.quantity }]
              : [],
        );
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.entries = [];
      });
  },
});

export const { hydrateGuestCart, removeGuestItem, updateGuestItem, clearGuestCart } =
  cartSlice.actions;
export default cartSlice.reducer;
