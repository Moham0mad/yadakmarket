import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProductCard } from "@/components/product/ProductCard";
import { Section } from "@/components/ui/Section";
import { sampleProducts } from "@/lib/sample-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "پیشنهادهای ویژه",
  description:
    "تخفیف‌های ویژه لوازم یدکی خودروهای ایرانی — یدک‌مارکت",
  alternates: { canonical: "/offers" },
};

export default function OffersPage() {
  const offers = sampleProducts.filter((product) => product.oldPrice);

  return (
    <>
      <Header />
      <main className="flex-1">
        <Section title="پیشنهادهای ویژه">
          {offers.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {offers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-muted">
              در حال حاضر پیشنهاد ویژه‌ای وجود ندارد.
            </p>
          )}
        </Section>
      </main>
      <Footer />
    </>
  );
}
