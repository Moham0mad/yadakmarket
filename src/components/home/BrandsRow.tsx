import { sampleBrands } from "@/lib/sample-data";
import Link from "next/link";

export function BrandsRow() {
  return (
    <div className="scrollbar-none -mx-4 flex gap-3 overflow-x-auto px-4 md:mx-0 md:justify-center md:px-0">
      {sampleBrands.map((brand) => (
        <Link
          key={brand.id}
          href={`/brands/${brand.slug}`}
          className="flex h-16 w-32 shrink-0 items-center justify-center rounded-card border border-navy-100 bg-white text-sm font-bold text-navy-600 shadow-soft transition-all duration-fast hover:-translate-y-0.5 hover:text-accent md:w-40"
        >
          {brand.name}
        </Link>
      ))}
    </div>
  );
}
