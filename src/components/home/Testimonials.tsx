import { sampleReviews } from "@/lib/sample-data";
import { StarIcon } from "@/components/ui/Icons";

export function Testimonials() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {sampleReviews.map((review) => (
        <figure
          key={review.id}
          className="flex h-full flex-col gap-3 rounded-card border border-navy-100 bg-white p-4 shadow-soft"
        >
          <div
            className="flex gap-0.5 text-accent"
            aria-label={`امتیاز ${review.rating} از ۵`}
          >
            {Array.from({ length: 5 }, (_, i) => (
              <StarIcon
                key={i}
                className={`h-4 w-4 ${i < review.rating ? "" : "text-navy-100"}`}
              />
            ))}
          </div>
          <blockquote className="flex-1 text-sm leading-7 text-navy-600">
            «{review.text}»
          </blockquote>
          <figcaption className="text-xs text-muted">
            {review.author} — خریدار قطعه برای {review.vehicle}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
