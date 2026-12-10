"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Gem, LockKeyhole, Shapes, Sparkles, UsersRound } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { MorphingText } from "@/components/ui/morphing-text";
import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity";
import { ShinyButton } from "@/components/ui/shiny-button";
import Text3DFlip from "@/components/ui/text-3d-flip";
import { loginSchema } from "@/features/validation/authSchema";
import { userSignin } from "@/features/redux-toolkit/slice/authSlice";
import type { AppDispatch } from "@/features/redux-toolkit/store/store";

type LoginValues = z.infer<typeof loginSchema>;
const LOGIN_MORPHING_WORDS = ["Astrologers", "Gemstones", "Categories"];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: LoginValues) => {
    setLoading(true);
    try {
      const result = await dispatch(userSignin(data));
      if (userSignin.fulfilled.match(result)) router.replace("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f1f4f8] text-slate-800 lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-[linear-gradient(145deg,#173d4a,#1e5964_55%,#bc9b5d)] p-14 text-white lg:flex lg:flex-col lg:justify-between xl:p-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-35"><AnimatedGridPattern numSquares={26} maxOpacity={0.16} duration={3.5} repeatDelay={1} className="fill-white/25 stroke-white/20 [mask-image:radial-gradient(520px_circle_at_center,white,transparent)]" /></div>
        <div aria-hidden className="absolute -bottom-40 -right-32 h-[520px] w-[520px] rounded-full border-[55px] border-white/5" />
        <div className="relative inline-flex w-fit items-center gap-3 rounded-xl bg-white px-4 py-2 text-slate-800 shadow-lg"><Image src="/icon.png" alt="" aria-hidden="true" width={36} height={32} className="h-8 w-8 object-contain" /><span className="font-serif text-xl font-semibold">AstroGati</span></div>
        <div className="relative max-w-xl py-12">
          <AnimatedShinyText className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#e8d8b2]">Administrator console</AnimatedShinyText>
          <Text3DFlip as="h1" className="max-w-xl font-serif text-4xl font-semibold leading-tight text-white xl:text-5xl" textClassName="text-white" flipTextClassName="text-[#f1dca7]" rotateDirection="top" staggerDuration={0.025} staggerFrom="center">The AstroGati control room</Text3DFlip>
          <MorphingText texts={LOGIN_MORPHING_WORDS} className="!mx-0 !mt-5 !h-12 !max-w-full !text-left !text-3xl !font-semibold !text-white sm:!text-4xl" />
          <p className="mt-5 max-w-lg leading-7 text-white/75">Manage astrologers, gemstone inventory, and the categories that organize your website from one secure dashboard.</p>
          <ScrollVelocityContainer className="mt-8 space-y-2 overflow-hidden text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f1dca7]/75">
            <ScrollVelocityRow baseVelocity={3} direction={1}>AstroGati Â· Insight Â· Inventory Â· Categories Â· </ScrollVelocityRow>
            <ScrollVelocityRow baseVelocity={3} direction={-1}>Astrologers Â· Gemstones Â· Administration Â· </ScrollVelocityRow>
          </ScrollVelocityContainer>
          <div className="mt-10 grid grid-cols-3 gap-3 text-sm text-white/85">{[{ label: "Astrologers", Icon: UsersRound }, { label: "Categories", Icon: Shapes }, { label: "Gemstones", Icon: Gem }].map(({ label, Icon }) => <div key={label} className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur"><Icon className="h-4 w-4" /><p className="mt-2">{label}</p></div>)}</div>
        </div>
        <p className="relative text-xs text-white/50">AstroGati Â· Admin workspace</p>
      </section>
      <section className="grid min-h-screen place-items-center px-5 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_20px_70px_rgba(22,45,58,0.1)] sm:p-10">
          <div className="mb-7 flex items-center gap-2 font-serif text-xl font-semibold lg:hidden"><Image src="/icon.png" alt="" aria-hidden="true" width={36} height={32} className="h-8 w-8 object-contain" /><span>AstroGati</span></div>
          <h2 className="font-serif text-3xl font-semibold text-slate-900">Administrator sign in</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">Use your administrator account to continue.</p>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            <div><label htmlFor="email" className="mb-2 block text-sm font-medium">Email address</label><input id="email" type="email" autoComplete="username" {...register("email")} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#b39250] focus:ring-4 focus:ring-[#b39250]/10" placeholder="admin@example.com" />{errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}</div>
            <div><label htmlFor="password" className="mb-2 block text-sm font-medium">Password</label><div className="relative"><input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" {...register("password")} className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-16 outline-none transition focus:border-[#b39250] focus:ring-4 focus:ring-[#b39250]/10" placeholder="Enter your password" /><button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute inset-y-0 right-4 text-xs font-medium text-slate-500">{showPassword ? "Hide" : "Show"}</button></div>{errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}</div>
            <ShinyButton type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(90deg,#b99b5b,#947438)] py-3.5 font-semibold text-white shadow-lg shadow-[#ad8841]/20 transition hover:brightness-105 disabled:opacity-60 [&>span:first-of-type]:flex [&>span:first-of-type]:items-center [&>span:first-of-type]:justify-center [&>span:first-of-type]:gap-2 [&>span:first-of-type]:text-white"><LockKeyhole className="h-4 w-4" />{loading ? "Signing inâ€¦" : "Sign in securely"}</ShinyButton>
          </form>
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-slate-500"><Sparkles className="h-3.5 w-3.5 text-[#b39250]" /> Restricted to authorized administrators</p>
        </div>
      </section>
    </main>
  );
}

