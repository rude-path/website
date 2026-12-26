import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Manrope } from "next/font/google";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import { themeScript } from "@/components/theme/theme-script";
import { MotionProvider } from "@/components/ui/motion-provider";
import { site } from "@/config/site";
import { getSiteUrl } from "@/server/env";
import "@/styles/globals.css";

const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope" });
const mono = JetBrains_Mono({ subsets: ["latin", "cyrillic"], variable: "--font-mono-face" });
const serif = Cormorant_Garamond({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600"], variable: "--font-cormorant", preload: false });

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: site.title, template: "%s · rude" },
    description: site.description,
    openGraph: { type: "website", locale: site.locale, siteName: site.name, title: site.title, description: site.description },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#090b10" },
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="ru" data-scroll-behavior="smooth" className={`${manrope.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript><style nonce={nonce}>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
      </head>
      <body>
        <a href="#main" className="sr-only z-50 rounded-full bg-accent px-4 py-2 text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          К содержимому
        </a>
        <MotionProvider nonce={nonce}>{children}</MotionProvider>
      </body>
    </html>
  );
}
