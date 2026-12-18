import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProductCard } from "@/components/product/ProductCard";
import { Section } from "@/components/ui/Section";
import { sampleProducts } from "@/lib/sample-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "جدیدترین محصولات",
  description:
    "جدیدترین لوازم یدکی اضافه‌شده به فروشگاه — یدک‌مارکت",
  alternates: { canonical: "/new-products" },
};

export default function NewProductsPage() {
  const newest = [...sampleProducts].reverse();

  return (
    <>
      <Header />
      <main className="flex-1">
        <Section title="جدیدترین محصولات">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {newest.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
