import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/features/redux-toolkit/provider/provider";
import Footer from "@/component/layout/footer/Footer";
import Navbar from "@/component/layout/navbar/navbar";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/features/theme/theme-provider";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "AstroGati",
  description:
    "Discover your cosmic path with personalized astrology, birth charts, horoscopes and professional astrologer consultations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn("font-sans", geist.variable)}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Providers>
            <Navbar />
            {children}
            <Footer />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
