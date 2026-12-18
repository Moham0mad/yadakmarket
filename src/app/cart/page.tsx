import { CartPageView } from "@/components/cart/CartPageView";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سبد خرید",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <CartPageView />
      </main>
      <Footer />
    </>
  );
}
