import type { Metadata, Viewport } from "next";
import { portfolioMetadata, portfolioShareImage, shareAccent, shareCard, siteName, siteOrigin } from "../lib/site-metadata.mjs";
import "./globals.css";

export const metadata: Metadata = {
  ...portfolioMetadata,
  metadataBase: new URL(siteOrigin),
  alternates: { canonical: "/" },
  openGraph: {
    ...portfolioMetadata,
    siteName,
    type: "website",
    url: "/",
    images: [portfolioShareImage],
  },
  twitter: { card: shareCard },
  icons: {
    icon: "/favicon.svg?v=pixelware",
    shortcut: "/favicon.svg?v=pixelware",
  },
};

export const viewport: Viewport = { themeColor: shareAccent };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before the first paint. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/site-theme.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
