import { Benefits } from "@/components/home/Benefits";
import { BrandsRow } from "@/components/home/BrandsRow";
import { BuyingGuide } from "@/components/home/BuyingGuide";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { Faq } from "@/components/home/Faq";
import { ProductSlider } from "@/components/home/ProductSlider";
import { Testimonials } from "@/components/home/Testimonials";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProductCard } from "@/components/product/ProductCard";
import { Section } from "@/components/ui/Section";
import { VehicleSelector } from "@/components/vehicle/VehicleSelector";
import { sampleProducts } from "@/lib/sample-data";

export default function HomePage() {
  const offers = sampleProducts.filter((p) => p.oldPrice);
  const bestSellers = sampleProducts.filter(
    (p) => p.stockStatus !== "unavailable",
  );
  const discounted = sampleProducts.filter((p) => p.oldPrice);
  const newest = [...sampleProducts].reverse();

  return (
    <>
      <Header />
      <main className="flex-1">
        <VehicleSelector />

        <Section title="دسته‌بندی محصولات">
          <CategoryGrid />
        </Section>

        <Section title="پیشنهادهای ویژه" moreHref="/offers">
          <ProductSlider products={offers} />
        </Section>

        <Section title="پرفروش‌ترین قطعات" moreHref="/category/all">
          <ProductSlider products={bestSellers} />
        </Section>

        <Section title="محصولات تخفیف‌دار" moreHref="/offers">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {discounted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Section>

        <Section title="جدیدترین محصولات" moreHref="/new-products">
          <ProductSlider products={newest} />
        </Section>

        <Section title="چرا خرید از یدک‌مارکت؟">
          <Benefits />
        </Section>

        <Section title="برندهای معتبر">
          <BrandsRow />
        </Section>

        <Section title="راهنمای خرید قطعات" moreHref="/blog">
          <BuyingGuide />
        </Section>

        <Section title="نظر مشتریان">
          <Testimonials />
        </Section>

        <Section title="سؤالات متداول">
          <Faq />
        </Section>
      </main>
      <Footer />
    </>
  );
}
