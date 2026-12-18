import { CheckoutView } from "@/components/cart/CheckoutView";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "تسویه حساب",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <CheckoutView />
      </main>
      <Footer />
    </>
  );
}
