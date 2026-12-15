import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Island Glow Tanning Studio · Leduc, Alberta",
  description:
    "UV tanning, VersaSpa® Pro sunless spray tans and salon skincare in Leduc, Alberta. Always sunshine & smiles at Island Glow!",
  openGraph: {
    title: "Island Glow Tanning Studio",
    description: "It's endless summer. UV tanning, sunless spray tans and skincare in Leduc, Alberta.",
    type: "website",
    locale: "en_CA",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f3ee",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cormorant.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
