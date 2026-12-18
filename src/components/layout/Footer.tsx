import { PhoneIcon } from "@/components/ui/Icons";
import { sampleCategories } from "@/lib/sample-data";
import Link from "next/link";

const serviceLinks = [
  { label: "سؤالات متداول", href: "/faq" },
  { label: "راهنمای خرید", href: "/blog" },
  { label: "ثبت درخواست پشتیبانی", href: "/account/support" },
  { label: "رویه مرجوعی کالا", href: "/pages/returns" },
  { label: "درباره ما", href: "/pages/about" },
  { label: "تماس با ما", href: "/pages/contact" },
];

export function Footer() {
  return (
    <footer className="mt-8 bg-navy-800 text-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-bold text-navy-800">
              یدک
            </span>
            <span className="text-lg font-bold">یدک‌مارکت</span>
          </div>
          <p className="mt-4 text-sm leading-7 text-white/70">
            فروشگاه اینترنتی لوازم یدکی خودروهای ایرانی؛ جستجوی دقیق قطعه بر اساس
            خودرو، شفافیت در قیمت و موجودی و ضمانت اصالت کالا.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
            <PhoneIcon className="h-4 w-4 text-accent" />
            پشتیبانی: ۰۲۱–۰۰۰۰۰۰۰
          </p>
        </div>

        <nav aria-label="دسته‌بندی‌ها">
          <h3 className="mb-4 text-sm font-bold text-white/90">دسته‌بندی‌ها</h3>
          <ul className="space-y-2.5 text-sm text-white/70">
            {sampleCategories.slice(0, 6).map((category) => (
              <li key={category.id}>
                <Link
                  href={`/category/${category.slug}`}
                  className="transition-colors duration-fast hover:text-accent"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="خدمات مشتریان">
          <h3 className="mb-4 text-sm font-bold text-white/90">خدمات مشتریان</h3>
          <ul className="space-y-2.5 text-sm text-white/70">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="transition-colors duration-fast hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white/90">اعتماد شما</h3>
          <p className="text-sm leading-7 text-white/70">
            جعبه اعتماد (نماد دومرحله‌ای) پس از ثبت دامنه و اخذ نماد در این بخش
            نمایش داده می‌شود.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="flex h-20 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[11px] text-white/50">
              نماد اعتماد
            </div>
            <div className="flex h-20 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[11px] text-white/50">
              ساماندهی
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4">
        <p className="container-page text-center text-xs text-white/50">
          © ۱۴۰۵ یدک‌مارکت — تمام حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
