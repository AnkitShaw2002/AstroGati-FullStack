import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../slice/authSlice";
import categorySlice from "../slice/categorySlice";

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

const noopStorage = {
    getItem: async () => null,
    setItem: async (_key: string, value: string) => value,
    removeItem: async () => undefined,
};

const browserStorage = {
    getItem: async (key: string) => {
        try {
            return window.localStorage.getItem(key);
        } catch {
            return null;
        }
    },
    setItem: async (key: string, value: string) => {
        try {
            window.localStorage.setItem(key, value);
        } catch {
            // Persistence can be unavailable in restricted browser contexts.
        }
        return value;
    },
    removeItem: async (key: string) => {
        try {
            window.localStorage.removeItem(key);
        } catch {
            // Persistence can be unavailable in restricted browser contexts.
        }
    },
};

const storage = typeof window === "undefined" ? noopStorage : browserStorage;

const authPersistConfig = {
    key: "auth",
    storage,
};

const persistedAuthReducer = persistReducer(
    authPersistConfig,
    authSlice
);


export const store = configureStore({
    reducer: {
        auth: persistedAuthReducer,
        categories: categorySlice,
       
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [
                    FLUSH,
                    REHYDRATE,
                    PAUSE,
                    PERSIST,
                    PURGE,
                    REGISTER,
                ],
            },
        }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
