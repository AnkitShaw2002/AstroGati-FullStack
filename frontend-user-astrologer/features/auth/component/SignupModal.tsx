"use client";

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export interface SignupFormValues {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  password: string;
}

interface SignupModalProps {
  isOpen: boolean;
  isLoading?: boolean;
  serverError?: string | null;
  onClose: () => void;
  onSwitchToLogin?: () => void;
  onSubmitSignup?: (data: SignupFormValues) => Promise<unknown> | void;
}

const countryCodes = [
  { code: "+91", flag: "🇮🇳", label: "India" },
  { code: "+1", flag: "🇺🇸", label: "USA" },
  { code: "+44", flag: "🇬🇧", label: "UK" },
  { code: "+61", flag: "🇦🇺", label: "Australia" },
];

export default function SignupModal({
  isOpen,
  isLoading = false,
  serverError = null,
  onClose,
  onSwitchToLogin,
  onSubmitSignup,
}: SignupModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const isFormValid =
    name.trim().length > 0 &&
    email.trim().length > 0 &&
    phone.trim().length >= 7 &&
    password.length >= 6;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isFormValid || isLoading) return;

    try {
      await onSubmitSignup?.({
        name: name.trim(),
        email: email.trim(),
        countryCode,
        phone: phone.trim(),
        password,
      });
      setSubmitted(true);
    } catch {
      // Error is captured in Redux state and displayed via serverError
    }
  };

  const resetAndClose = () => {
    if (isLoading) return;
    setSubmitted(false);
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setShowPassword(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="signup-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-0 backdrop-blur-xs sm:p-4"
      onClick={resetAndClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-dvh w-full flex-col justify-between overflow-x-hidden overflow-y-auto bg-[#0b0914] px-6 pt-[calc(env(safe-area-inset-top)+24px)] pb-[calc(env(safe-area-inset-bottom)+24px)] text-white sm:h-auto sm:max-h-[90dvh] sm:max-w-[420px] sm:rounded-2xl sm:border sm:border-white/15 sm:bg-[#141124]/95 sm:p-7 sm:shadow-2xl sm:shadow-amber-500/10"
      >
        {/* Subtle Cosmic Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-amber-400/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 size-64 rounded-full bg-purple-700/15 blur-3xl"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={resetAndClose}
          disabled={isLoading}
          aria-label="Close sign up modal"
          className="absolute top-4 right-4 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors duration-150 hover:border-amber-300/40 hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line
              x1="18"
              y1="6"
              x2="6"
              y2="18"
            />
            <line
              x1="6"
              y1="6"
              x2="18"
              y2="18"
            />
          </svg>
        </button>

        {/* Brand Header */}
        <div className="relative z-1 mb-5 flex flex-col items-center justify-center gap-2 text-center">
          <div className="flex size-12 items-center justify-center rounded-full border border-amber-300/35 bg-linear-to-br from-amber-400/20 to-orange-500/20 text-amber-300 shadow-md shadow-amber-500/10">
            <svg
              className="size-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
              />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Mysta</span>
        </div>

        {/* Main Content */}
        <div className="relative z-1 flex-1">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.4}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m4.5 12.75 6 6 9-13.5"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">Account Created</h3>
              <p className="mt-1.5 text-sm text-gray-300">
                Welcome to Mysta, <span className="font-medium text-amber-300">{name}</span>. Your
                celestial profile is ready.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 w-full cursor-pointer rounded-xl bg-linear-to-r from-amber-400 to-orange-500 py-3 text-sm font-bold text-gray-950 shadow-lg shadow-amber-500/20 transition-all hover:brightness-110 active:scale-98"
              >
                Continue
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-3.5"
            >
              <div>
                <h3
                  id="signup-modal-title"
                  className="text-lg font-semibold text-white"
                >
                  Create Account
                </h3>
                <p className="mt-0.5 text-xs text-gray-400 sm:text-sm">
                  Enter your details to begin your astrological journey
                </p>
              </div>

              {/* Backend Error Banner */}
              {serverError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
                >
                  {serverError}
                </div>
              )}

              {/* Name */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="signup-name"
                  className="text-xs font-medium text-gray-300"
                >
                  Full Name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#0b0914]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-amber-400 focus:outline-none disabled:opacity-60"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="signup-email"
                  className="text-xs font-medium text-gray-300"
                >
                  Email Address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#0b0914]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-amber-400 focus:outline-none disabled:opacity-60"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="signup-phone"
                  className="text-xs font-medium text-gray-300"
                >
                  Phone Number
                </label>
                <div className="flex min-w-0 gap-2">
                  <select
                    aria-label="Country code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    disabled={isLoading}
                    className="cursor-pointer rounded-xl border border-white/10 bg-[#0b0914]/80 px-2.5 py-2.5 text-sm text-white transition-colors focus:border-amber-400 focus:outline-none disabled:opacity-60"
                  >
                    {countryCodes.map((item) => (
                      <option
                        key={item.code}
                        value={item.code}
                        className="bg-[#141124] text-white"
                      >
                        {item.flag} {item.code}
                      </option>
                    ))}
                  </select>
                  <input
                    id="signup-phone"
                    type="tel"
                    name="phone"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="Phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))}
                    disabled={isLoading}
                    required
                    className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#0b0914]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-amber-400 focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="signup-password"
                  className="text-xs font-medium text-gray-300"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    autoComplete="new-password"
                    placeholder="Create a password (min. 6 chars)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    required
                    minLength={6}
                    className="w-full rounded-xl border border-white/10 bg-[#0b0914]/80 py-2.5 pr-11 pl-3.5 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-amber-400 focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-pressed={showPassword}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 cursor-pointer text-gray-400 transition-colors hover:text-amber-300"
                  >
                    {showPassword ? (
                      <EyeOff
                        className="size-4"
                        aria-hidden="true"
                      />
                    ) : (
                      <Eye
                        className="size-4"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isFormValid || isLoading}
                className="mt-1.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-amber-400 to-orange-500 py-3 text-sm font-bold text-gray-950 shadow-lg shadow-amber-500/20 transition-all duration-150 hover:brightness-110 active:scale-98 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:brightness-100"
              >
                {isLoading ? "Creating Account..." : "Sign Up"}
              </button>

              {onSwitchToLogin && (
                <p className="pt-1 text-center text-xs text-gray-400">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={onSwitchToLogin}
                    disabled={isLoading}
                    className="cursor-pointer font-semibold text-amber-300 underline-offset-4 hover:underline disabled:opacity-50"
                  >
                    Sign In
                  </button>
                </p>
              )}
            </form>
          )}
        </div>

        {/* Legal Footer */}
        <p className="relative z-1 mt-5 text-center text-[11px] leading-relaxed text-gray-500">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
