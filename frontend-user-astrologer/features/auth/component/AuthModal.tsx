"use client";

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { LoginFormValues, RegisterFormValues } from "@/features/typescript/auth.type";
import type { AuthModalMode } from "@/features/redux-toolkit/slice/authSlice";
import { signInSchema, signUpSchema } from "@/features/validation/auth.validation";

interface AuthModalProps {
  isOpen: boolean;
  mode: AuthModalMode;
  isLoading?: boolean;
  serverError?: string | null;
  onClose: () => void;
  onModeChange: (mode: AuthModalMode) => void;
  onSubmitSignin: (values: LoginFormValues) => Promise<unknown> | void;
  onSubmitSignup: (values: RegisterFormValues) => Promise<unknown> | void;
}

export default function AuthModal({
  isOpen,
  mode,
  isLoading = false,
  serverError = null,
  onClose,
  onModeChange,
  onSubmitSignin,
  onSubmitSignup,
}: AuthModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  if (!isOpen) return null;

  const isSignup = mode === "signup";

  const handleSwitchMode = (nextMode: AuthModalMode) => {
    setLocalError(null);
    setShowPassword(false);
    onModeChange(nextMode);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLocalError(null);

    const trimmedEmail = email.trim();
    const validation = isSignup
      ? signUpSchema.safeParse({ name, phone, email: trimmedEmail, password })
      : signInSchema.safeParse({ email: trimmedEmail, password });
    if (!validation.success) {
      setLocalError(validation.error.issues[0]?.message ?? "Check the information and try again.");
      return;
    }

    try {
      if (isSignup) {
        await onSubmitSignup({
          name: name.trim(),
          phone: phone.trim(),
          email: trimmedEmail,
          password,
        } as RegisterFormValues);
      } else {
        await onSubmitSignin({
          email: trimmedEmail,
          password,
        });
      }
    } catch {
      // Error state and toast are handled in authSlice
    }
  };

  const displayError = localError || serverError;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-3"
      style={{
        color: "#4c4c4c",
        fontFamily: "var(--v2-font-display, inherit)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[360px] rounded-2xl border-2 border-[#E8D420]/75 bg-[#FFFEF6]/95 p-4 shadow-[0_20px_50px_-18px_rgba(0,0,0,0.35)] ring-1 ring-black/10 backdrop-blur-md sm:p-5"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-2.5">
          <div>
            <span className="inline-block rounded-full bg-[#F1E135]/50 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#4c4c4c] uppercase">
              {isSignup ? "Create Account" : "Welcome Back"}
            </span>
            <h2
              id="auth-modal-title"
              className="mt-1.5 text-lg font-bold tracking-tight text-[#1f1f1f]"
            >
              {isSignup ? "Sign Up" : "Sign In"}
            </h2>
            <p className="mt-0.5 text-xs text-[#4c4c4c]/75">
              {isSignup ? "Verify your email after signing up." : "Access your saved Kundlis."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/[0.12] bg-white/85 text-base leading-none font-semibold text-[#4c4c4c] transition-colors hover:border-[#E8D420] hover:bg-[#F1E135]/35"
          >
            ×
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="mt-3.5 grid grid-cols-2 gap-1 rounded-xl border border-black/[0.09] bg-white/80 p-1">
          <button
            type="button"
            onClick={() => handleSwitchMode("signin")}
            className={`cursor-pointer rounded-lg py-1.5 text-xs font-semibold transition-all ${
              !isSignup
                ? "bg-[#F1E135] text-[#1f1f1f]"
                : "bg-transparent text-[#4c4c4c]/75 hover:text-[#1f1f1f]"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode("signup")}
            className={`cursor-pointer rounded-lg py-1.5 text-xs font-semibold transition-all ${
              isSignup
                ? "bg-[#F1E135] text-[#1f1f1f]"
                : "bg-transparent text-[#4c4c4c]/75 hover:text-[#1f1f1f]"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-3.5 space-y-2.5"
        >
          {isSignup && (
            <>
              <div>
                <label
                  htmlFor="auth-name"
                  className="mb-1 block text-[11px] font-semibold tracking-wide text-[#4c4c4c] uppercase"
                >
                  Full Name
                </label>
                <input
                  id="auth-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-black/[0.14] bg-white/90 px-3 py-2 text-xs text-[#1f1f1f] outline-none transition-colors placeholder:text-[#4c4c4c]/45 focus:border-[#E8D420] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-phone"
                  className="mb-1 block text-[11px] font-semibold tracking-wide text-[#4c4c4c] uppercase"
                >
                  Phone Number
                </label>
                <input
                  id="auth-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-black/[0.14] bg-white/90 px-3 py-2 text-xs text-[#1f1f1f] outline-none transition-colors placeholder:text-[#4c4c4c]/45 focus:border-[#E8D420] focus:bg-white"
                />
              </div>
            </>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="mb-1 block text-[11px] font-semibold tracking-wide text-[#4c4c4c] uppercase"
            >
              Email
            </label>
            <input
              id="auth-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-black/[0.14] bg-white/90 px-3 py-2 text-xs text-[#1f1f1f] outline-none transition-colors placeholder:text-[#4c4c4c]/45 focus:border-[#E8D420] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="mb-1 block text-[11px] font-semibold tracking-wide text-[#4c4c4c] uppercase"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="auth-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={isSignup ? "new-password" : "current-password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-lg border border-black/[0.14] bg-white/90 py-2 pr-10 pl-3 text-xs text-[#1f1f1f] outline-none transition-colors placeholder:text-[#4c4c4c]/45 focus:border-[#E8D420] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                title={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center rounded-r-lg text-[#716452] transition-colors hover:text-[#8a5a12] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#8a5a12]"
              >
                {showPassword ? (
                  <EyeOff
                    size={16}
                    aria-hidden="true"
                  />
                ) : (
                  <Eye
                    size={16}
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </div>

          {displayError && (
            <p
              role="alert"
              className="rounded-lg border border-[#FF6B6B]/45 bg-[#FF6B6B]/10 px-3 py-2 text-[11px] font-medium text-[#9e2a2b]"
            >
              {displayError}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-1 w-full cursor-pointer rounded-lg border border-[#E8D420] bg-[#F1E135] px-4 py-2 text-xs font-semibold text-[#1f1f1f] transition-colors hover:bg-[#E8D420] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {getSubmitLabel(isLoading, isSignup)}
          </button>
        </form>

        {/* Footer Toggle */}
        <p className="mt-3.5 text-center text-[11px] text-[#4c4c4c]/75">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            type="button"
            onClick={() => handleSwitchMode(isSignup ? "signin" : "signup")}
            className="cursor-pointer border-none bg-transparent p-0 font-semibold text-[#1f1f1f] underline decoration-[#E8D420] underline-offset-2 hover:text-[#8a6d00]"
          >
            {isSignup ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}

function getSubmitLabel(isLoading: boolean, isSignup: boolean) {
  if (isLoading) {
    return isSignup ? "Creating Account..." : "Signing In...";
  }

  return isSignup ? "Create Account" : "Sign In";
}
