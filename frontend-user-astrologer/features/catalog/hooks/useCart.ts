"use client";

import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/features/redux-toolkit/store/store";
import {
  addCartItem,
  removeCartItem,
  removeGuestItem,
  updateCartItem,
  updateGuestItem,
  clearCart,
  clearGuestCart,
} from "@/features/redux-toolkit/slice/cart.slice";
import type { Gemstone } from "@/features/typescript/catalog.type";

export function useCart() {
  const dispatch = useDispatch<AppDispatch>();
  const entries = useSelector((state: RootState) => state.cart.entries);
  const authenticated = useSelector((state: RootState) =>
    Boolean(state.auth.token || state.auth.user),
  );
  const add = useCallback(
    (gemstone: Gemstone) => dispatch(addCartItem(gemstone)).unwrap(),
    [dispatch],
  );
  const remove = useCallback(
    async (id: string) => {
      if (authenticated) {
        const entry = entries.find((item) => item.gemstone.id === id || item.cartItemId === id);
        await dispatch(removeCartItem(entry?.cartItemId || id)).unwrap();
      } else {
        dispatch(removeGuestItem(id));
      }
    },
    [authenticated, dispatch, entries],
  );
  const update = useCallback(
    async (id: string, quantity: number) => {
      if (authenticated) {
        const entry = entries.find((item) => item.gemstone.id === id || item.cartItemId === id);
        await dispatch(updateCartItem({ id: entry?.cartItemId || id, quantity })).unwrap();
      } else {
        dispatch(updateGuestItem({ id, quantity }));
      }
    },
    [authenticated, dispatch, entries],
  );
  const clear = useCallback(async () => {
    if (authenticated) await dispatch(clearCart()).unwrap();
    else dispatch(clearGuestCart());
  }, [authenticated, dispatch]);
  return { entries, add, remove, update, clear };
}
