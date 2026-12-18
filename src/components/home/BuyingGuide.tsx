import { sampleArticles } from "@/lib/sample-data";
import { ChevronLeftIcon } from "@/components/ui/Icons";
import Link from "next/link";

export function BuyingGuide() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {sampleArticles.map((article) => (
        <Link
          key={article.id}
          href={`/blog/${article.slug}`}
          className="group flex h-full flex-col gap-2 rounded-card border border-navy-100 bg-white p-4 shadow-soft transition-shadow duration-fast hover:shadow-card"
        >
          <h3 className="text-sm font-bold leading-6 text-navy-800 transition-colors duration-fast group-hover:text-accent">
            {article.title}
          </h3>
          <p className="flex-1 text-xs leading-6 text-muted">{article.excerpt}</p>
          <span className="flex items-center gap-1 text-xs font-medium text-accent">
            {article.readMinutes.toLocaleString("fa-IR")} دقیقه مطالعه
            <ChevronLeftIcon className="h-3.5 w-3.5" />
          </span>
        </Link>
      ))}
    </div>
  );
}
