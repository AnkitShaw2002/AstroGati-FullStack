"use client";

import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/features/redux-toolkit/store/store";
import {
  fetchCart,
  hydrateGuestCart,
  syncGuestCart,
} from "@/features/redux-toolkit/slice/cart.slice";
import { syncGuestKundaliToAccount } from "@/features/catalog/api/guestKundaliSync";

export default function CartSessionSync() {
  const dispatch = useDispatch<AppDispatch>();
  const { token, user } = useSelector((state: RootState) => state.auth);
  const attempted = useRef<string | null>(null);

  useEffect(() => {
    const key = token || (user ? "authenticated" : null);
    if (!key) {
      attempted.current = null;
      dispatch(hydrateGuestCart());
      return;
    }
    if (attempted.current === key) return;
    attempted.current = key;
    void syncGuestKundaliToAccount();
    const guestCart = localStorage.getItem("astrogati-cart");
    if (guestCart && guestCart !== "[]")
      void dispatch(syncGuestCart())
        .unwrap()
        .catch(() => dispatch(fetchCart()));
    else void dispatch(fetchCart());
  }, [dispatch, token, user]);

  return null;
}
