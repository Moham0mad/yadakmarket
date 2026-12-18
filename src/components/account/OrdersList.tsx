"use client";

import { ButtonLink } from "@/components/ui/Button";
import { listOrders } from "@/lib/orders";
import type { OrderRecord } from "@/lib/orders";
import Link from "next/link";
import { useEffect, useState } from "react";

const STATUS_LABEL: Record<OrderRecord["status"], string> = {
  awaiting_supply_confirmation: "در انتظار تأیید تأمین",
};

const STATUS_STYLE: Record<OrderRecord["status"], string> = {
  awaiting_supply_confirmation: "border-amber-200 bg-amber-50 text-amber-700",
};

function formatToman(amount: number): string {
  return `${amount.toLocaleString("fa-IR")} تومان`;
}

export function OrdersList() {
  const [orders, setOrders] = useState<OrderRecord[] | null>(null);

  useEffect(() => {
    setOrders(listOrders());
  }, []);

  if (orders === null) {
    return null;
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-card border border-navy-100 bg-white p-8 text-center shadow-soft">
        <p className="text-sm text-muted">هنوز سفارشی ثبت نکرده‌اید.</p>
        <div className="mt-4 flex justify-center">
          <ButtonLink href="/category/all">مشاهده قطعات</ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {orders.map((order) => (
        <li
          key={order.code}
          className="rounded-card border border-navy-100 bg-white p-4 shadow-soft"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-navy-800" dir="ltr">
              {order.code}
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] ${STATUS_STYLE[order.status]}`}
            >
              {STATUS_LABEL[order.status]}
            </span>
          </div>
          <p className="mt-2 text-xs text-muted">
            {new Date(order.createdAt).toLocaleDateString("fa-IR")} —{" "}
            {order.items.length} قطعه — جمع: {formatToman(order.totals.total)}
          </p>
          <Link
            href={`/order/success/${order.code}`}
            className="mt-2 inline-block text-xs font-medium text-accent hover:underline"
          >
            مشاهده جزئیات سفارش
          </Link>
        </li>
      ))}
      <li className="rounded-card border border-navy-100 bg-surface p-4 text-xs leading-6 text-muted">
        این فهرست سفارش‌های ثبت‌شده در همین مرورگر را نشان می‌دهد؛ پس از اتصال
        حساب کاربری به سرور، سفارش‌ها روی همه دستگاه‌های شما در دسترس خواهد بود.
      </li>
    </ul>
  );
}
