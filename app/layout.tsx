import type { Metadata, Viewport } from "next";
import { portfolioMetadata, portfolioShareImage, shareCard, siteName, siteOrigin } from "../lib/site-metadata.mjs";
import "./globals.css";

const { themeColor, ...pageMetadata } = portfolioMetadata;
export const metadata: Metadata = {
  ...pageMetadata,
  metadataBase: new URL(siteOrigin),
  alternates: { canonical: "/" },
  openGraph: {
    ...pageMetadata,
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

export const viewport: Viewport = { themeColor };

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
