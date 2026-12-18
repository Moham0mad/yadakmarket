import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductGallery, ProductPurchasePanel } from "@/components/product/ProductDetail";
import { StockBadge } from "@/components/ui/StockBadge";
import { Section } from "@/components/ui/Section";
import {
  getAlternativeProducts,
  getProductBySlug,
  getRelatedProducts,
  sampleProducts,
  sampleReviews,
} from "@/lib/sample-data";
import {
  breadcrumbJsonLd,
  jsonLdScript,
  productJsonLd,
  SITE_URL,
} from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ProductPageProps {
  params: { slug: string };
}

export function generateStaticParams(): { slug: string }[] {
  return sampleProducts.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "محصول یافت نشد" };
  return {
    title: `${product.name} — کد ${product.partCode}`,
    description: product.description.slice(0, 160),
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      type: "website",
      title: product.name,
      description: product.description.slice(0, 160),
      url: `${SITE_URL}/product/${product.slug}`,
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const alternatives = getAlternativeProducts(product);
  const category = product.categorySlug;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(productJsonLd(product))}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: "خانه", href: "/" },
            { name: "دسته‌بندی", href: `/category/${category}` },
            { name: product.name, href: `/product/${product.slug}` },
          ]),
        )}
      />
      <Header />
      <main className="flex-1">
        <nav aria-label="مسیر صفحه" className="container-page pt-4 text-xs text-muted">
          <Link href="/" className="hover:text-accent">خانه</Link>
          <span className="mx-1.5">/</span>
          <Link href={`/category/${product.categorySlug}`} className="hover:text-accent">
            دسته‌بندی
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-navy-800">{product.name}</span>
        </nav>

        <div className="container-page grid gap-6 py-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ProductGallery productName={product.name} />

            <div className="mt-6 rounded-card border border-navy-100 bg-white p-4 shadow-soft md:p-5">
              <h2 className="section-title">مشخصات فنی</h2>
              <dl className="mt-3 divide-y divide-navy-100">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-4 py-2.5 text-sm">
                    <dt className="text-muted">{spec.label}</dt>
                    <dd className="font-medium text-navy-800">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-4 rounded-card border border-navy-100 bg-white p-4 shadow-soft md:p-5">
              <h2 className="section-title">خودروهای سازگار</h2>
              <p className="mt-1 text-xs text-muted">
                فقط سازگاری ثبت‌شده در کاتالوگ فنی یا تأییدشده توسط تأمین‌کننده نمایش داده می‌شود.
              </p>
              <ul className="mt-3 divide-y divide-navy-100">
                {product.compatibleVehicles.map((vehicle, index) => (
                  <li
                    key={index}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
                  >
                    <span className="font-medium text-navy-800">
                      {vehicle.make} {vehicle.model}
                      {vehicle.trim ? ` — تیپ ${vehicle.trim}` : ""} ({vehicle.yearFrom.toLocaleString("fa-IR")} تا {vehicle.yearTo.toLocaleString("fa-IR")})
                    </span>
                    <span className="rounded-full border border-navy-100 bg-surface px-2 py-0.5 text-[11px] text-muted">
                      {vehicle.source === "catalog" ? "کاتالوگ فنی" : "تأیید تأمین‌کننده"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-card border border-navy-100 bg-white p-4 shadow-soft md:p-5">
              <h2 className="section-title">توضیحات محصول</h2>
              <p className="mt-3 text-sm leading-7 text-navy-600">{product.description}</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-32">
              <h1 className="text-lg font-bold leading-8 text-navy-800 md:text-xl">
                {product.name}
              </h1>
              <p className="mt-2 text-xs text-muted">
                برند: {product.brand} · کد فنی:{" "}
                <span dir="ltr">{product.partCode}</span>
              </p>
              <div className="mt-3">
                <StockBadge status={product.stockStatus} long />
              </div>
              <div className="mt-4">
                <ProductPurchasePanel product={product} />
              </div>
            </div>
          </div>
        </div>

        {alternatives.length > 0 && (
          <Section title="محصولات جایگزین">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {alternatives.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </Section>
        )}

        {related.length > 0 && (
          <Section title="محصولات مرتبط">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </Section>
        )}

        <Section title="نظر مشتریان">
          <div className="grid gap-4 md:grid-cols-3">
            {sampleReviews.map((review) => (
              <figure
                key={review.id}
                className="rounded-card border border-navy-100 bg-white p-4 shadow-soft"
              >
                <blockquote className="text-sm leading-7 text-navy-600">
                  «{review.text}»
                </blockquote>
                <figcaption className="mt-3 text-xs text-muted">
                  {review.author} — {review.vehicle}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-muted">
            ثبت نظر و پرسش‌وپاسخ پس از فعال‌سازی حساب کاربری در مرحله ششم پروژه در دسترس خواهد بود.
          </p>
        </Section>
      </main>
      <Footer />
    </>
  );
}
