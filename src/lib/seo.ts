import type { Product, StockStatus } from "./types";

/**
 * آدرس پایه سایت برای Canonical، Open Graph و Sitemap.
 * در محیط عملیاتی از متغیر NEXT_PUBLIC_SITE_URL خوانده می‌شود.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://yadakmarket.local"
).replace(/\/$/, "");

export const SITE_NAME = "یدک‌مارکت";

/**
 * نگاشت وضعیت موجودی به Schema.org.
 * «on_request» یعنی موجودی تأیید نشده؛ هرگز InStock نمایش داده نمی‌شود.
 */
export function schemaAvailability(status: StockStatus): string {
  switch (status) {
    case "confirmed":
      return "https://schema.org/InStock";
    case "on_request":
      return "https://schema.org/PreOrder";
    default:
      return "https://schema.org/OutOfStock";
  }
}

export function productJsonLd(product: Product): Record<string, unknown> {
  const offer: Record<string, unknown> = {
    "@type": "Offer",
    url: `${SITE_URL}/product/${product.slug}`,
    price: product.price,
    priceCurrency: "IRR",
    availability: schemaAvailability(product.stockStatus),
    itemCondition: "https://schema.org/NewCondition",
  };

  if (product.oldPrice && product.oldPrice > product.price) {
    offer.priceValidUntil = new Date(
      Date.now() + 30 * 24 * 60 * 60 * 1000,
    )
      .toISOString()
      .slice(0, 10);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.partCode,
    mpn: product.partCode,
    brand: { "@type": "Brand", name: product.brand },
    offers: offer,
  };
}

export function breadcrumbJsonLd(
  items: { name: string; href: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

export function jsonLdScript(data: Record<string, unknown> | Record<string, unknown>[]) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}
