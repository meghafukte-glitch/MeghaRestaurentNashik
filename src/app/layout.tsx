import type { Metadata } from "next";
import { CartProvider } from "../context/CartContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peruchi Wadi | Authentic Maharashtrian Food",
  description:
    "Peruchi Wadi - Enjoy authentic Chulivarachi Misal and traditional Maharashtrian food in Nashik.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}