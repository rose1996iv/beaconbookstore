import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Manrope,
  Noto_Sans_Myanmar,
} from "next/font/google";
import localFont from "next/font/local";

import { CartProvider } from "@/components/providers/cart-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getAuthSession, isAdminEmail } from "@/lib/auth";
import { createMetadata, siteConfig } from "@/lib/site";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const myanmarFont = Noto_Sans_Myanmar({
  variable: "--font-myanmar",
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
});

const pyidaungsuFont = localFont({
  variable: "--font-myanmar-alt",
  src: [
    {
      path: "../public/fonts/Pyidaungsu-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Pyidaungsu-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/Pyidaungsu-Numbers.ttf",
      weight: "500",
      style: "normal",
    },
  ],
  display: "swap",
  fallback: ["sans-serif"],
});

export const metadata: Metadata = createMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sessionPromise = getAuthSession();

  return (
    <RootLayoutInner sessionPromise={sessionPromise}>{children}</RootLayoutInner>
  );
}

async function RootLayoutInner({
  children,
  sessionPromise,
}: Readonly<{
  children: React.ReactNode;
  sessionPromise: ReturnType<typeof getAuthSession>;
}>) {
  const session = await sessionPromise;
  const isAdmin = isAdminEmail(session?.user?.email);

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${displayFont.variable} ${bodyFont.variable} ${myanmarFont.variable} ${pyidaungsuFont.variable} bg-ivory font-sans text-ink antialiased`}
      >
        <CartProvider>
          <div className="relative min-h-screen overflow-x-clip">
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(circle_at_top,_rgba(199,160,97,0.18),_transparent_58%)]" />
            <SiteHeader user={session?.user ?? null} isAdmin={isAdmin} />
            <main>{children}</main>
            <SiteFooter />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
