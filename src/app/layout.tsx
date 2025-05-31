import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import NavBar from "./components/nav-bar";
import { Footer } from "@/components/ui/footer";
import ScrollToTop from "./components/scroll-to-top";
import { Analytics } from "@vercel/analytics/react"
import { Toaster } from "@/components/ui/sonner"
// import AuthProvider from "./auth/Provider";
import { CartProvider } from "@/hooks/cardContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Eclypse",
  description: "Eclypse is a premium fashion brand offering a curated selection of timeless and elegant clothing. Our mission is to provide high-quality garments that embody sophistication and style.",
  authors: [{ name: "Team Eclypse", url: "https://eclypse.store/aboutus" }],
  keywords: ["eclypse", 'fashion', 'premium clothing', 'elegant attire', 'sustainable fashion'],
  creator: "Pritish",
  openGraph: {
    title: "Eclypse",
    description: "Eclypse is a premium fashion brand offering a curated selection of timeless and elegant clothing. Our mission is to provide high-quality garments that embody sophistication and style.",
    url: "https://eclypse.store",
    images: [
      {
        url: "/eclypse-logo.png",
        width: 256,
        height: 256,
        alt: "Eclypse Logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
          <CartProvider>
          
          <NavBar />
            {children}
          <Toaster />
          <Analytics />
          <ScrollToTop />
          <Footer />
          </CartProvider>
      </body>
    </html>
  );
}