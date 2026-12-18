import { OrdersList } from "@/components/account/OrdersList";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Section } from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سفارش‌های من",
  robots: { index: false },
};

export default function AccountOrdersPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Section title="سفارش‌های من">
          <OrdersList />
        </Section>
      </main>
      <Footer />
    </>
  );
}
