import { sampleCategories, sampleProducts } from "@/lib/sample-data";
import { SITE_URL } from "@/lib/seo";
import type { MetadataRoute } from "next";

/**
 * Sitemap بر پایه داده‌های نمایشی فعلی.
 * پس از اتصال کامل فرانت به Backend (مرحله ششم/هفتم)،
 * منبع داده به API محصولات واقعی تغییر می‌کند.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/category/all`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/offers`, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/new-products`, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/faq`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/cart`, changeFrequency: "monthly", priority: 0.3 },
  ];

  const categoryEntries: MetadataRoute.Sitemap = sampleCategories.map(
    (category) => ({
      url: `${SITE_URL}/category/${category.slug}`,
      changeFrequency: "daily",
      priority: 0.8,
    }),
  );

  const productEntries: MetadataRoute.Sitemap = sampleProducts.map(
    (product) => ({
      url: `${SITE_URL}/product/${product.slug}`,
      changeFrequency: "daily",
      priority: 0.7,
    }),
  );

  return [...staticEntries, ...categoryEntries, ...productEntries];
}
