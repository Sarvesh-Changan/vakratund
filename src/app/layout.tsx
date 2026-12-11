import type { Metadata } from "next";
import type { Viewport } from "next";
import localFont from "next/font/local";
import { WebVitals } from "@/components/site/web-vitals";
import { DEFAULT_OG_IMAGE_PATH, getSiteUrl } from "@/lib/seo/metadata";
import { env } from "@/lib/env";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});
const sora = localFont({
  src: [
    { path: "../../node_modules/@fontsource/sora/files/sora-latin-600-normal.woff2", weight: "600" },
    { path: "../../node_modules/@fontsource/sora/files/sora-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-sora",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: "Vakratund Construction", template: "%s | Vakratund Construction" },
  description: "Civil engineering, PMC and turnkey project development since 2003.",
  openGraph: { type: "website", siteName: "Vakratund Construction", images: [{ url: DEFAULT_OG_IMAGE_PATH, alt: "Vakratund Construction" }] },
  twitter: { card: "summary_large_image", images: [DEFAULT_OG_IMAGE_PATH] },
  verification: {
    ...(env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: env.NEXT_PUBLIC_GSC_VERIFICATION } : {}),
    ...(env.NEXT_PUBLIC_BING_VERIFICATION ? { other: { "msvalidate.01": env.NEXT_PUBLIC_BING_VERIFICATION } } : {}),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${sora.variable}`}><body className="min-h-screen"><WebVitals />{children}</body></html>;
}
