import { CookieValueTypes } from "cookies-next";

export type RegisterFormValues = {
    name: string;
    email: string;
    phone: string;
    password: string;
};

export type LoginFormValues = {
    email: string;
    password: string;
};

export type User = {
    _id: string;
    name: string;
    email: string;
    phone: string;
    password: string;
}

export type AuthState = {
  user: User | null;
  token: string | Promise<CookieValueTypes>|null;
  isLoading: boolean;
  error: string | null;
};

export interface RegisterResponse {
  success?: boolean;
  message?: string;
  data?: {
    verificationLink?: string;
  };
}