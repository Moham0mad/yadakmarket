import { sampleFaqs } from "@/lib/sample-data";
import { ChevronDownIcon } from "@/components/ui/Icons";

export function Faq() {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {sampleFaqs.map((faq) => (
        <details
          key={faq.id}
          className="group rounded-card border border-navy-100 bg-white shadow-soft"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-sm font-bold text-navy-800 [&::-webkit-details-marker]:hidden">
            {faq.question}
            <ChevronDownIcon className="h-5 w-5 shrink-0 text-muted transition-transform duration-fast group-open:rotate-180" />
          </summary>
          <p className="border-t border-navy-100 p-4 text-sm leading-7 text-muted">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
