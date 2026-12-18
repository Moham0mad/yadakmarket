import { categoryIcons } from "@/components/ui/Icons";
import { sampleCategories } from "@/lib/sample-data";
import Link from "next/link";

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9">
      {sampleCategories.map((category) => {
        const Icon = categoryIcons[category.icon];
        return (
          <Link
            key={category.id}
            href={`/category/${category.slug}`}
            className="flex flex-col items-center gap-2 rounded-card border border-navy-100 bg-white p-3 text-center shadow-soft transition-all duration-fast hover:-translate-y-0.5 hover:border-accent-100 hover:shadow-card"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-navy-700 transition-colors duration-fast group-hover:bg-accent-50">
              <Icon className="h-6 w-6" />
            </span>
            <span className="text-xs font-medium leading-5 text-navy-800">
              {category.name}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
