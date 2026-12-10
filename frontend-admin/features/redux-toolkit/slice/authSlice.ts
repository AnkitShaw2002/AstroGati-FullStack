import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { getCookie, setCookie } from "cookies-next";
import { toast } from "sonner";
import AxiosInstance from "@/services/axios/axiosInstance";
import { endPoints } from "@/services/endpoints/endpoints";

const cookie = (name: string) => getCookie(name);
const initialState: {
  loading: boolean;
  user: Record<string, unknown> | null;
  error: string | null;
  token: string | null;
  role: string | null;
} = {
  loading: false,
  user: (cookie("user") ? JSON.parse(cookie("user") as string) : null) as Record<string, unknown> | null,
  error: null as string | null,
  token: (cookie("token") as string) ?? null,
  role: (cookie("role") as string) ?? null,
};

export const userSignin = createAsyncThunk<unknown, { email: string; password: string }, { rejectValue: string }>("auth/signin", async (data, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.post(endPoints.auth.login, data);
    const payload = response.data;
    if (payload?.success === false || payload?.status === false) {
      const message = payload?.message || "Login failed";
      toast.error(message);
      return rejectWithValue(message);
    }
    const user = payload?.data?.user ?? payload?.user ?? payload?.data ?? {};
    const role = String(user?.role ?? "").toLowerCase();
    if (role !== "admin") {
      const message = "Only an administrator account can sign in here.";
      toast.error(message);
      return rejectWithValue(message);
    }
    const accessToken = payload?.data?.accessToken ?? payload?.accessToken ?? payload?.token;
    if (!accessToken) {
      const message = "The login response did not include an access token.";
      toast.error(message);
      return rejectWithValue(message);
    }
    const refreshToken = payload?.data?.refreshToken ?? payload?.refreshToken;
    const normalized = { ...payload, accessToken, refreshToken, data: user };
    const options = { path: "/", sameSite: "lax" as const, secure: typeof window !== "undefined" && window.location.protocol === "https:" };
    setCookie("token", accessToken, options);
    if (refreshToken) setCookie("refresh-token", refreshToken, options);
    setCookie("role", "admin", options);
    setCookie("user", JSON.stringify(user), options);
    toast.success(payload?.message || "Login successful");
    return normalized;
  } catch (error) {
    const err = error as AxiosError<{ message?: string }>;
    const message = err.response?.data?.message || "Login failed";
    toast.error(message);
    return rejectWithValue(message);
  }
});

const authSlice = createSlice({
  name: "auth", initialState,
  reducers: {
    clearSession(state) {
      state.loading = false; state.user = null; state.token = null; state.role = null;
    },
  },
  extraReducers: (builder) => builder
    .addCase(userSignin.pending, (state) => { state.loading = true; state.error = null; })
    .addCase(userSignin.fulfilled, (state, action) => {
      const payload = action.payload as { accessToken?: string; refreshToken?: string; data?: Record<string, unknown>; status?: boolean; message?: string };
      state.loading = false; state.token = payload.accessToken ?? null; state.user = payload.data ?? null; state.role = String(payload.data?.role ?? "admin");
    })
    .addCase(userSignin.rejected, (state, action) => {
      state.loading = false; state.error = action.payload || action.error.message || "Login failed";
    }),
});

export default authSlice.reducer;
export const { clearSession } = authSlice.actions;
