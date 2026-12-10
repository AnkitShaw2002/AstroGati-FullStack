"use client";

import React from "react";
import { Provider } from "react-redux";

import { CookiesNextProvider } from "cookies-next";
import { store } from "../store/store";

import { Suspense } from "react";
import GlobalAuthModals from "@/features/auth/component/GlobalAuthModals";
import QueryProvider from "@/features/tanstack-query/provider/QueryProvider";
import ThemeToaster from "@/component/common/ThemeToaster";
import CartSessionSync from "@/features/catalog/component/CartSessionSync";
// import AuthToastListener from "@/component/common/AuthToastListener"; // Adjust import path

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Provider store={store}>
        <CookiesNextProvider>
          <QueryProvider>
            <ThemeToaster />
            <CartSessionSync />

            {/* Suspense wrapper is recommended by Next.js when using useSearchParams */}
            {/* // Inside RootLayout body (within your Redux Provider): */}
            <Suspense fallback={null}>
              {/* <AuthToastListener /> */}
              <GlobalAuthModals />
            </Suspense>

            {children}
          </QueryProvider>
        </CookiesNextProvider>
      </Provider>
    </>
  );
}
