import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

import { Nunito as NunitoFont } from "next/font/google";

const nunito = NunitoFont({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AR LUXE — Fine Footwear Mianwali",
  description: "Mature, upscale luxury footwear e-commerce platform in Mianwali, Pakistan. Handcrafted Peshawari chappals, Italian Oxfords, and Loafers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="bg-ivory text-ink min-h-screen flex flex-col font-sans">
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <WhatsAppFloatingButton />
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
