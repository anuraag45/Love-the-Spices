import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { SpiceLoadingScreen } from "@/components/SpiceLoadingScreen";

export const metadata: Metadata = {
  title: "Ramniklal Pure Gujarati Spices, Whole Masalas & Royal Mukhwas | Est. 1985",
  description:
    "Heritage Indian spices, stone-ground Mahuva red chillies, high-curcumin turmeric, shahi garam masala, royal kadak chai masala, and 100% supari-free mouth fresheners.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col antialiased">
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <SpiceLoadingScreen />
              {children}
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
