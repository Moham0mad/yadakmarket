import { CartIcon, PhoneIcon, SearchIcon, UserIcon } from "@/components/ui/Icons";
import { sampleCategories } from "@/lib/sample-data";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white shadow-soft">
      <div className="container-page flex h-16 items-center gap-3 md:h-20 md:gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-800 text-sm font-bold text-white md:h-10 md:w-10">
            یدک
          </span>
          <span className="hidden text-lg font-bold text-navy-800 md:block">
            یدک‌مارکت
          </span>
        </Link>

        <form
          action="/search"
          role="search"
          className="flex h-11 flex-1 items-center gap-2 rounded-xl border border-navy-100 bg-surface px-3 transition-colors duration-fast focus-within:border-navy-400 focus-within:bg-white md:h-12"
        >
          <SearchIcon className="h-5 w-5 shrink-0 text-muted" />
          <input
            type="search"
            name="q"
            placeholder="جستجوی نام قطعه، کد فنی یا برند…"
            className="h-full w-full bg-transparent text-sm outline-none placeholder:text-navy-400"
          />
          <button
            type="submit"
            className="hidden shrink-0 rounded-lg bg-navy-800 px-4 py-1.5 text-xs font-medium text-white transition-colors duration-fast hover:bg-navy-700 md:block"
          >
            جستجو
          </button>
        </form>

        <div className="flex shrink-0 items-center gap-1 md:gap-3">
          <span className="hidden items-center gap-1.5 text-xs text-muted lg:flex">
            <PhoneIcon className="h-4 w-4 text-accent" />
            پشتیبانی ۰۲۱–۰۰۰۰۰۰۰
          </span>
          <Link
            href="/auth/login"
            className="flex h-10 items-center gap-1.5 rounded-xl border border-navy-200 px-3 text-xs font-medium text-navy-800 transition-colors duration-fast hover:border-navy-400 hover:bg-navy-50 md:text-sm"
          >
            <UserIcon className="h-5 w-5" />
            <span className="hidden md:inline">ورود | ثبت‌نام</span>
          </Link>
          <Link
            href="/cart"
            aria-label="سبد خرید"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white transition-colors duration-fast hover:bg-accent-600"
          >
            <CartIcon className="h-5 w-5" />
            <span className="absolute -left-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-navy-800 text-[10px] font-bold">
              ۰
            </span>
          </Link>
        </div>
      </div>

      <nav className="border-t border-navy-100 bg-white">
        <div className="container-page scrollbar-none flex h-11 items-center gap-1 overflow-x-auto md:justify-center md:gap-2">
          {sampleCategories.map((category) => (
            <Link
              key={category.id}
              href={`/category/${category.slug}`}
              className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-navy-600 transition-colors duration-fast hover:bg-navy-50 hover:text-accent md:text-sm"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
