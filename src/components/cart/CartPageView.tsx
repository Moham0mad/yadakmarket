"use client";

import { Button, ButtonLink } from "@/components/ui/Button";
import { PackageIcon } from "@/components/ui/Icons";
import { useCart } from "@/lib/cart-context";
import {
  FREE_SHIPPING_THRESHOLD,
  SAMPLE_DISCOUNT_CODES,
} from "@/lib/checkout-constants";
import { formatToman, type StockStatus } from "@/lib/types";
import Link from "next/link";
import { useMemo, useState } from "react";

const stockLabels: Record<StockStatus, string> = {
  confirmed: "موجود",
  on_request: "قابل سفارش — پس از استعلام",
  unavailable: "ناموجود",
};

export function CartPageView() {
  const { items, subtotal, ready, setQuantity, removeItem, clear } = useCart();
  const [code, setCode] = useState("");
  const [appliedCode, setAppliedCode] = useState("");
  const [codeError, setCodeError] = useState("");

  const discount = useMemo(() => {
    if (!appliedCode) return 0;
    const rule = SAMPLE_DISCOUNT_CODES[appliedCode];
    if (!rule) return 0;
    return Math.min(Math.round((subtotal * rule.percent) / 100), rule.maxAmount);
  }, [appliedCode, subtotal]);

  const shippingCost =
    items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 89_000;
  const total = Math.max(subtotal - discount, 0) + shippingCost;
  const hasOnRequest = items.some((item) => item.stockStatus === "on_request");

  if (!ready) {
    return <div className="container-page py-10"><div className="skeleton h-40 w-full" /></div>;
  }

  if (items.length === 0) {
    return (
      <div className="container-page py-16 text-center">
        <PackageIcon className="mx-auto h-16 w-16 text-navy-200" />
        <h1 className="mt-4 text-lg font-bold text-navy-800">سبد خرید شما خالی است</h1>
        <p className="mt-2 text-sm text-muted">
          برای یافتن قطعه مناسب، خودروی خود را در صفحه اصلی انتخاب کنید.
        </p>
        <ButtonLink href="/" className="mt-6">رفتن به صفحه اصلی</ButtonLink>
      </div>
    );
  }

  function applyCode() {
    const normalized = code.trim().toUpperCase();
    if (SAMPLE_DISCOUNT_CODES[normalized]) {
      setAppliedCode(normalized);
      setCodeError("");
    } else {
      setAppliedCode("");
      setCodeError("کد تخفیف معتبر نیست.");
    }
  }

  return (
    <div className="container-page py-6">
      <h1 className="mb-4 text-xl font-bold text-navy-800">سبد خرید</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          {hasOnRequest && (
            <p className="rounded-card border border-amber-200 bg-amber-50 p-3 text-xs leading-6 text-amber-700">
              قطعه‌های «قابل سفارش» پس از استعلام از تأمین‌کننده نهایی می‌شوند و مبلغی
              برای آن‌ها قبل از تأیید موجودی دریافت نمی‌شود.
            </p>
          )}

          {items.map((item) => (
            <div
              key={item.productId}
              className="flex gap-3 rounded-card border border-navy-100 bg-white p-3 shadow-soft"
            >
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-surface">
                <PackageIcon className="h-9 w-9 text-navy-200" />
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/product/${item.slug}`}
                  className="line-clamp-1 text-sm font-medium text-navy-800 hover:text-accent"
                >
                  {item.name}
                </Link>
                <p className="mt-1 text-xs text-muted">
                  {item.brand} · <span dir="ltr">{item.partCode}</span> · {stockLabels[item.stockStatus]}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="افزایش تعداد"
                      onClick={() => setQuantity(item.productId, item.quantity + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface font-bold text-navy-800 hover:bg-navy-50"
                    >
                      +
                    </button>
                    <span className="w-6 text-center text-sm font-bold">
                      {item.quantity.toLocaleString("fa-IR")}
                    </span>
                    <button
                      type="button"
                      aria-label="کاهش تعداد"
                      onClick={() => setQuantity(item.productId, item.quantity - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface font-bold text-navy-800 hover:bg-navy-50"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="mr-2 text-xs text-red-600 hover:text-red-700"
                    >
                      حذف
                    </button>
                  </div>
                  <span className="text-sm font-bold text-navy-800">
                    {formatToman(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-between">
            <Button variant="ghost" size="sm" onClick={clear}>
              خالی کردن سبد
            </Button>
            <ButtonLink href="/" variant="ghost" size="sm">
              ادامه خرید
            </ButtonLink>
          </div>
        </div>

        <aside className="h-fit rounded-card border border-navy-100 bg-white p-4 shadow-soft lg:sticky lg:top-32">
          <h2 className="text-sm font-bold text-navy-800">خلاصه سفارش</h2>

          <div className="mt-3 flex gap-2">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="کد تخفیف"
              className="h-10 w-full rounded-lg border border-navy-100 px-3 text-sm outline-none transition-colors duration-fast focus:border-navy-400"
            />
            <Button size="sm" variant="ghost" onClick={applyCode}>
              اعمال
            </Button>
          </div>
          {codeError && <p className="mt-1.5 text-xs text-red-600">{codeError}</p>}
          <p className="mt-1.5 text-[11px] leading-5 text-muted">
            در این نسخه نمایشی کد <span dir="ltr">YADAK10</span> فعال است؛ کدهای
            تخفیف واقعی پس از اتصال به Backend تعریف می‌شوند.
          </p>
          {appliedCode && (
            <p className="mt-1.5 text-xs text-emerald-700">
              کد {appliedCode} اعمال شد.
            </p>
          )}

          <dl className="mt-4 space-y-2.5 border-t border-navy-100 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">جمع کالاها</dt>
              <dd className="font-medium">{formatToman(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>تخفیف</dt>
                <dd>{formatToman(discount)}−</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted">هزینه ارسال</dt>
              <dd className="font-medium">
                {shippingCost === 0 ? (
                  <span className="text-emerald-700">رایگان</span>
                ) : (
                  formatToman(shippingCost)
                )}
              </dd>
            </div>
            {shippingCost > 0 && (
              <p className="text-xs leading-5 text-muted">
                خرید بالای {formatToman(FREE_SHIPPING_THRESHOLD)} — ارسال رایگان
              </p>
            )}
            <div className="flex justify-between border-t border-navy-100 pt-3 text-base">
              <dt className="font-bold">مبلغ قابل پرداخت</dt>
              <dd className="font-bold text-navy-800">{formatToman(total)}</dd>
            </div>
          </dl>

          <ButtonLink href="/checkout" size="lg" className="mt-4 w-full">
            ادامه فرایند خرید
          </ButtonLink>
        </aside>
      </div>
    </div>
  );
}
