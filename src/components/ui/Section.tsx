import { ChevronLeftIcon } from "@/components/ui/Icons";
import Link from "next/link";
import type { ReactNode } from "react";

export function Section({
  title,
  moreHref,
  moreLabel = "مشاهده همه",
  children,
  className = "",
}: {
  title: string;
  moreHref?: string;
  moreLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`container-page py-6 md:py-8 ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="section-title">
          <span className="ml-2 inline-block h-5 w-1 rounded-full bg-accent align-middle" />
          {title}
        </h2>
        {moreHref && (
          <Link
            href={moreHref}
            className="flex items-center gap-1 text-sm text-muted transition-colors duration-fast hover:text-accent"
          >
            {moreLabel}
            <ChevronLeftIcon className="h-4 w-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
