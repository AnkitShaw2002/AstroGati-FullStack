import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/features/redux-toolkit/provider/provider";
import ConditionalLayout from "@/component/hiddencomponent/hiddencomnent";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AstroGati Admin",
  description: "AstroGati administration dashboard",
};

export default function RootLayout({ children }: 
  // LayoutProps<"/">
  Readonly<{
  children: React.ReactNode;
}>
) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
<Providers>
          
          <Suspense fallback={<div className="min-h-screen bg-white dark:bg-slate-950" />}>
            <ConditionalLayout>{children}</ConditionalLayout>
          </Suspense>
        </Providers>
        </body>
    </html>
  );
}
