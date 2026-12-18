import type { StockStatus } from "@/lib/types";

const statusConfig: Record<
  StockStatus,
  { label: string; classes: string; longLabel?: string }
> = {
  confirmed: {
    label: "موجود",
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  on_request: {
    label: "قابل سفارش — پس از استعلام",
    classes: "bg-amber-50 text-amber-700 border-amber-200",
  },
  unavailable: {
    label: "ناموجود",
    classes: "bg-surface text-muted border-navy-100",
  },
};

export function StockBadge({
  status,
  long = false,
}: {
  status: StockStatus;
  long?: boolean;
}) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] leading-5 ${config.classes}`}
    >
      {long ? config.label : config.longLabel ?? config.label}
    </span>
  );
}
