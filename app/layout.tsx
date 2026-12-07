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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
