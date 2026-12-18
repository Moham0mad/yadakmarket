import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { OrderSuccessView } from "@/components/cart/OrderSuccessView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ثبت سفارش",
  robots: { index: false },
};

export default function OrderSuccessPage({
  params,
}: {
  params: { code: string };
}) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <OrderSuccessView code={params.code} />
      </main>
      <Footer />
    </>
  );
}
