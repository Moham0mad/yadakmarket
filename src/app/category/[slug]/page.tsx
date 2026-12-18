import { CategoryView } from "@/components/category/CategoryView";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import {
  getCategoryBySlug,
  getProductsForCategory,
  sampleCategories,
} from "@/lib/sample-data";
import { breadcrumbJsonLd, jsonLdScript, SITE_URL } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface CategoryPageProps {
  params: { slug: string };
}

export function generateStaticParams(): { slug: string }[] {
  return [
    { slug: "all" },
    ...sampleCategories.map((category) => ({
      slug: category.slug,
    })),
  ];
}

export function generateMetadata({ params }: CategoryPageProps): Metadata {
  const category =
    params.slug === "all" ? undefined : getCategoryBySlug(params.slug);
  const name = category?.name ?? "همه قطعات";
  const canonical = `/category/${params.slug}`;
  return {
    title: `خرید ${name}`,
    description: `فهرست ${name} با فیلتر قیمت، برند و موجودی — یدک‌مارکت`,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      title: `خرید ${name}`,
      url: `${SITE_URL}${canonical}`,
    },
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const slug = params.slug;
  if (slug !== "all" && !getCategoryBySlug(slug)) notFound();

  const category = slug === "all" ? undefined : getCategoryBySlug(slug);
  const products = getProductsForCategory(slug);
  const categoryName = category ? `قطعات ${category.name}` : "همه قطعات";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: "خانه", href: "/" },
            { name: categoryName, href: `/category/${slug}` },
          ]),
        )}
      />
      <Header />
      <main className="flex-1">
        <CategoryView categoryName={categoryName} products={products} />
      </main>
      <Footer />
    </>
  );
}
