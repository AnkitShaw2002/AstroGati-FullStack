import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import {
  LoginFormValues,
  RegisterFormValues,
  RegisterResponse,
} from "@/features/typescript/auth.type";
import { getCookie, setCookie, deleteCookie } from "cookies-next";
import { toast } from "sonner";
import AxiosInstance from "@/services/axios/axiosInstance";
import { endPoints } from "@/services/endpoints/endpoints";

export type AuthModalMode = "signin" | "signup";

const token = (getCookie("token") as string) ?? null;
const role = (getCookie("role") as string) ?? null;
const rawUser = getCookie("user");
const user = rawUser ? JSON.parse(rawUser as string) : null;

interface AuthUser {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  isVerified?: boolean;
}

interface SigninApiResponse {
  success?: boolean;
  status?: boolean;
  message?: string;
  data?: {
    user?: AuthUser;
    accessToken?: string;
    refreshToken?: string;
  };
}

interface AuthSliceState {
  loading: boolean;
  user: AuthUser | null;
  error: string | null;
  token: string | null;
  role: string | null;
  isAuthOpen: boolean;
  isVerifyEmailOpen: boolean;
  registeredEmail: string | null;
  authModalMode: AuthModalMode;
}

const initialState: AuthSliceState = {
  loading: false,
  user,
  error: null,
  token,
  role,
  isAuthOpen: false,
  isVerifyEmailOpen: false,
  registeredEmail: null,
  authModalMode: "signin",
};

export const registerUser = createAsyncThunk<
  RegisterResponse,
  RegisterFormValues,
  { rejectValue: string }
>("auth/register", async (data, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.post(endPoints.auth.register, data);
    return response.data;
  } catch (error) {
    const err = error as AxiosError<{ message?: string }>;
    return rejectWithValue(err.response?.data?.message || "Registration failed");
  }
});

export const userSignin = createAsyncThunk<
  SigninApiResponse,
  LoginFormValues,
  { rejectValue: string }
>("auth/signin", async (data, { rejectWithValue }) => {
  try {
    const response = await AxiosInstance.post(endPoints.auth.login, data);
    return response.data;
  } catch (error) {
    const err = error as AxiosError<{ message?: string }>;
    return rejectWithValue(err.response?.data?.message || "Login failed");
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    openAuthModal: (state, action: PayloadAction<AuthModalMode | undefined>) => {
      if (action.payload) {
        state.authModalMode = action.payload;
      }
      state.isVerifyEmailOpen = false;
      state.error = null;
      state.isAuthOpen = true;
    },
    closeAuthModal: (state) => {
      state.isAuthOpen = false;
      state.error = null;
    },
    openVerifyEmailModal: (state, action: PayloadAction<string | null | undefined>) => {
      state.isAuthOpen = false;
      state.registeredEmail = action.payload ?? state.registeredEmail;
      state.isVerifyEmailOpen = true;
    },
    closeVerifyEmailModal: (state) => {
      state.isVerifyEmailOpen = false;
    },
    setAuthModalMode: (state, action: PayloadAction<AuthModalMode>) => {
      state.authModalMode = action.payload;
      state.error = null;
    },
    logoutLocal: (state) => {
      state.token = null;
      state.user = null;
      state.role = null;
      deleteCookie("token", { path: "/" });
      deleteCookie("refresh-token", { path: "/" });
      deleteCookie("role", { path: "/" });
      deleteCookie("user", { path: "/" });
      toast.success("Logged out successfully");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.isAuthOpen = false;
        state.authModalMode = "signin";
        state.registeredEmail = action.meta.arg.email;
        state.isVerifyEmailOpen = true;
        toast.success(
          (action.payload as { message?: string })?.message ||
            "Verification link sent to your email.",
        );
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        const message = action.payload || "Registration failed";
        state.error = message;
        toast.error(message);
      })
      .addCase(userSignin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userSignin.fulfilled, (state, { payload }) => {
        const authData = payload?.data;
        const signedInUser = authData?.user ?? null;
        const accessToken = authData?.accessToken ?? null;
        const refreshToken = authData?.refreshToken ?? null;

        state.loading = false;
        state.error = null;
        state.token = accessToken;
        state.user = signedInUser;
        state.role = signedInUser?.role ?? null;
        state.isAuthOpen = false;
        state.isVerifyEmailOpen = false;

        if (accessToken) {
          setCookie("token", accessToken, { path: "/", sameSite: "lax" });
        }
        if (refreshToken) {
          setCookie("refresh-token", refreshToken, {
            path: "/",
            sameSite: "lax",
          });
        }
        if (signedInUser?.role) {
          setCookie("role", signedInUser.role, { path: "/", sameSite: "lax" });
        }
        if (signedInUser) {
          setCookie("user", JSON.stringify(signedInUser), {
            path: "/",
            sameSite: "lax",
          });
        }

        toast.success(payload?.message || "Login successful");
      })
      .addCase(userSignin.rejected, (state, action) => {
        state.loading = false;
        const message = action.payload || action.error.message || "Login failed";
        state.error = message;
        toast.error(message);
      });
  },
});

export const {
  openAuthModal,
  closeAuthModal,
  openVerifyEmailModal,
  closeVerifyEmailModal,
  setAuthModalMode,
  logoutLocal,
} = authSlice.actions;

export default authSlice.reducer;
