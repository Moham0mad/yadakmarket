"use client";

import { ButtonLink } from "@/components/ui/Button";
import { ShieldCheckIcon } from "@/components/ui/Icons";
import { getOrder, type OrderRecord } from "@/lib/orders";
import { formatToman } from "@/lib/types";
import Link from "next/link";
import { useEffect, useState } from "react";

export function OrderSuccessView({ code }: { code: string }) {
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setOrder(getOrder(code) ?? null);
    setChecked(true);
  }, [code]);

  if (!checked) {
    return <div className="container-page py-10"><div className="skeleton h-40 w-full" /></div>;
  }

  if (!order) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-lg font-bold text-navy-800">سفارشی با این کد پیدا نشد</h1>
        <p className="mt-2 text-sm text-muted">
          سفارش‌ها در این نسخه در مرورگر شما ذخیره می‌شوند؛ اگر حافظه مرورگر پاک شده باشد،
          سفارش قبلی در دسترس نیست. در نسخه نهایی، سفارش‌ها روی سرور نگهداری می‌شوند.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <ButtonLink href="/account/orders" variant="ghost">سفارش‌های من</ButtonLink>
          <ButtonLink href="/">صفحه اصلی</ButtonLink>
        </div>
      </div>
    );
  }

  const createdAt = new Date(order.createdAt).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="container-page max-w-2xl py-10">
      <div className="rounded-panel border border-emerald-200 bg-emerald-50 p-5 text-center">
        <ShieldCheckIcon className="mx-auto h-12 w-12 text-emerald-600" />
        <h1 className="mt-3 text-lg font-bold text-navy-800">سفارش شما ثبت شد</h1>
        <p className="mt-1 text-sm text-navy-600">
          کد سفارش: <span className="font-bold" dir="ltr">{order.code}</span> — {createdAt}
        </p>
        <p className="mt-2 text-xs leading-6 text-navy-600">
          وضعیت فعلی: <strong>در انتظار تأیید موجودی از تأمین‌کننده</strong> — پس از تأیید،
          لینک پرداخت برای شما پیامک می‌شود. هیچ مبلغی تا تأیید موجودی دریافت نمی‌شود.
        </p>
      </div>

      <div className="mt-6 rounded-card border border-navy-100 bg-white p-4 shadow-soft">
        <h2 className="text-sm font-bold text-navy-800">اقلام سفارش</h2>
        <ul className="mt-3 divide-y divide-navy-100 text-sm">
          {order.items.map((item, index: number) => (
            <li key={index} className="flex justify-between gap-2 py-2.5">
              <span>
                {item.name} × {item.quantity.toLocaleString("fa-IR")}
              </span>
              <span className="font-medium">{formatToman(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-2 border-t border-navy-100 pt-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">جمع کالاها</dt>
            <dd>{formatToman(order.totals.subtotal)}</dd>
          </div>
          {order.totals.discount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <dt>تخفیف</dt>
              <dd>{formatToman(order.totals.discount)}−</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-muted">ارسال ({order.shippingMethod})</dt>
            <dd>{order.totals.shipping === 0 ? "رایگان" : formatToman(order.totals.shipping)}</dd>
          </div>
          <div className="flex justify-between border-t border-navy-100 pt-2 font-bold">
            <dt>مبلغ نهایی</dt>
            <dd className="text-navy-800">{formatToman(order.totals.total)}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 rounded-card border border-navy-100 bg-white p-4 text-sm shadow-soft">
        <h2 className="text-sm font-bold text-navy-800">نشانی تحویل</h2>
        <p className="mt-2 leading-7 text-navy-600">
          {order.address.fullName} — {order.address.mobile}
          <br />
          {order.address.province}، {order.address.city}، {order.address.line}
          <br />
          کد پستی: <span dir="ltr">{order.address.postalCode}</span>
        </p>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        <ButtonLink href="/account/orders" variant="ghost">سفارش‌های من</ButtonLink>
        <ButtonLink href="/">ادامه خرید</ButtonLink>
      </div>
      <p className="mt-4 text-center text-[11px] text-muted">
        در این نسخه توسعه، سفارش در مرورگر شما ذخیره می‌شود؛ صفحات حساب کاربری در مرحله
        ششم تکمیل می‌شوند. <Link href="/account/orders" className="underline">مشاهده سفارش‌ها</Link>
      </p>
    </div>
  );
}
