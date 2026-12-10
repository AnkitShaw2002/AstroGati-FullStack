"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { useDispatch, useSelector } from "react-redux";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";
import { toast } from "sonner";
import AuthModal from "@/features/auth/component/AuthModal";
import {
  closeAuthModal,
  closeVerifyEmailModal,
  openAuthModal,
  registerUser,
  setAuthModalMode,
  userSignin,
} from "@/features/redux-toolkit/slice/authSlice";
import type { RootState } from "@/features/redux-toolkit/store/store";

export default function GlobalAuthModals() {
  const dispatch = useDispatch<ThunkDispatch<RootState, unknown, UnknownAction>>();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const { isAuthOpen, isVerifyEmailOpen, registeredEmail, authModalMode, loading, error } =
    useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const requestedAuth = searchParams.get("auth");
    const verified = searchParams.get("verified");
    if (requestedAuth === "signin") {
      dispatch(openAuthModal("signin"));
    }
    if (!verified && !requestedAuth) return;

    if (verified === "true") {
      toast.success("Email verified successfully. Please sign in.");
      dispatch(openAuthModal("signin"));
    } else if (verified === "false") {
      toast.error("Email verification failed or link expired.");
    }

    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.delete("verified");
    nextParams.delete("auth");
    const nextUrl = nextParams.toString() ? `${pathname}?${nextParams.toString()}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [searchParams, pathname, router, dispatch]);

  const showAuthModal = mounted && isAuthOpen;
  const showVerifyEmailModal = mounted && isVerifyEmailOpen;

  return (
    <>
      <AuthModal
        isOpen={showAuthModal}
        mode={authModalMode}
        isLoading={loading}
        serverError={error}
        onClose={() => dispatch(closeAuthModal())}
        onModeChange={(nextMode) => dispatch(setAuthModalMode(nextMode))}
        onSubmitSignin={async (payload) => {
          await dispatch(userSignin(payload)).unwrap();
          const destination = searchParams.get("from");
          if (destination?.startsWith("/") && !destination.startsWith("//"))
            router.push(destination);
        }}
        onSubmitSignup={(payload) => dispatch(registerUser(payload)).unwrap()}
      />

      {showVerifyEmailModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="verify-email-title"
          onClick={() => dispatch(closeVerifyEmailModal())}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-3"
          style={{
            color: "#4c4c4c",
            fontFamily: "var(--v2-font-display, inherit)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] rounded-2xl border-2 border-[#E8D420]/75 bg-[#FFFEF6]/95 p-5 shadow-[0_20px_50px_-18px_rgba(0,0,0,0.35)] ring-1 ring-black/10 backdrop-blur-md"
          >
            <span className="inline-block rounded-full bg-[#F1E135]/50 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#4c4c4c] uppercase">
              Verification Sent
            </span>
            <h2
              id="verify-email-title"
              className="mt-2 text-lg font-bold tracking-tight text-[#1f1f1f]"
            >
              Check Your Email
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4c4c4c]/80">
              A verification link has been sent to{" "}
              <strong className="font-semibold text-[#1f1f1f]">
                {registeredEmail || "your email address"}
              </strong>
              . Click the link in your email to verify your account, then sign in.
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => dispatch(openAuthModal("signin"))}
                className="w-full cursor-pointer rounded-lg border border-[#E8D420] bg-[#F1E135] px-4 py-2 text-xs font-semibold text-[#1f1f1f] transition-colors hover:bg-[#E8D420]"
              >
                Go to Sign In
              </button>
              <button
                type="button"
                onClick={() => dispatch(closeVerifyEmailModal())}
                className="w-full cursor-pointer rounded-lg border border-black/[0.12] bg-white/80 px-4 py-2 text-xs font-semibold text-[#4c4c4c] transition-colors hover:bg-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
