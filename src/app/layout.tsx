import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | فروشگاه اینترنتی لوازم یدکی خودرو`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "خرید آنلاین لوازم یدکی خودروهای ایرانی با ضمانت اصالت کالا، جستجوی قطعه بر اساس خودرو و ارسال سریع به سراسر ایران.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: SITE_NAME,
    url: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <p className="bg-navy-800 py-1.5 text-center text-xs text-white/90">
          نسخه توسعه — داده‌های نمایشی معیار واقعی قیمت و موجودی نیستند
        </p>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
