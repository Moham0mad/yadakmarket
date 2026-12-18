import { Faq } from "@/components/home/Faq";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Section } from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سؤالات متداول",
  description:
    "پاسخ پرسش‌های رایج درباره خرید لوازم یدکی، ارسال، ضمانت و مرجوعی — یدک‌مارکت",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Section title="سؤالات متداول">
          <Faq />
        </Section>
      </main>
      <Footer />
    </>
  );
}
