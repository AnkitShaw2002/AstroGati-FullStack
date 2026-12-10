import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../slice/authSlice";
import astrologySlice from "../slice/astrology.slice";
import dashaSlice from "../slice/dasha.slice";
import kundliSlice from "../slice/kundli.slice";
import cartSlice from "../slice/cart.slice";

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

import createWebStorage from "redux-persist/lib/storage/createWebStorage";

const createNoopStorage = () => ({
  getItem: () => Promise.resolve(null),
  setItem: (...args: [string, string]) => Promise.resolve(args[1]),
  removeItem: () => Promise.resolve(),
});

const storage = typeof window === "undefined" ? createNoopStorage() : createWebStorage("local");

const authPersistConfig = {
  key: "auth",
  storage,
  blacklist: ["isAuthOpen", "authModalMode"],
};

const persistedAuthReducer = persistReducer(authPersistConfig, authSlice);

// astrologySlice,
//     dashaSlice,
//     kundliSlice

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    astrology: astrologySlice,
    dasha: dashaSlice,
    kundli: kundliSlice,
    cart: cartSlice,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
