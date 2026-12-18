"use client";

import { Button } from "@/components/ui/Button";
import { PackageIcon, ShieldCheckIcon, TruckIcon } from "@/components/ui/Icons";
import { useCart } from "@/lib/cart-context";
import { formatToman, discountPercent, type Product } from "@/lib/types";
import { useState } from "react";

export function ProductPurchasePanel({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState("");
  const [added, setAdded] = useState(false);
  const discount = discountPercent(product.price, product.oldPrice);

  const total = product.price * quantity;

  function handleAdd() {
    addItem(product, quantity);
    setAdded(true);
    setNotice("");
  }

  function handleInquiry() {
    setNotice(
      "استعلام از تأمین‌کننده پس از اتصال Backend فعال می‌شود؛ موجودی قطعی فعلاً اعلام نمی‌شود.",
    );
  }

  return (
    <div className="rounded-card border border-navy-100 bg-white p-4 shadow-soft md:p-5">
      <div className="flex items-end justify-between gap-2">
        <div>
          {product.oldPrice && (
            <p className="text-xs text-muted line-through">
              {formatToman(product.oldPrice)}
            </p>
          )}
          <p className="text-xl font-bold text-navy-800">
            {formatToman(product.price)}
          </p>
        </div>
        {discount && (
          <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-white">
            {discount.toLocaleString("fa-IR")}٪ تخفیف
          </span>
        )}
      </div>

      <ul className="mt-4 space-y-2.5 text-sm text-navy-600">
        {product.stockStatus === "confirmed" && product.leadTimeDays && (
          <li className="flex items-center gap-2">
            <TruckIcon className="h-5 w-5 text-accent" />
            ارسال تقریبی تا {product.leadTimeDays.toLocaleString("fa-IR")} روز کاری
          </li>
        )}
        {product.warranty && (
          <li className="flex items-center gap-2">
            <ShieldCheckIcon className="h-5 w-5 text-emerald-600" />
            ضمانت اصالت کالا
          </li>
        )}
      </ul>

      {product.stockStatus !== "unavailable" && (
        <div className="mt-4 flex items-center justify-between rounded-xl bg-surface px-3 py-2">
          <span className="text-sm text-navy-600">تعداد</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="افزایش تعداد"
              onClick={() => setQuantity((q) => Math.min(q + 1, 9))}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-lg font-bold text-navy-800 shadow-soft transition-colors duration-fast hover:bg-navy-50"
            >
              +
            </button>
            <span className="w-6 text-center text-sm font-bold">
              {quantity.toLocaleString("fa-IR")}
            </span>
            <button
              type="button"
              aria-label="کاهش تعداد"
              onClick={() => setQuantity((q) => Math.max(q - 1, 1))}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-lg font-bold text-navy-800 shadow-soft transition-colors duration-fast hover:bg-navy-50"
            >
              −
            </button>
          </div>
        </div>
      )}

      {product.stockStatus === "confirmed" ? (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <Button onClick={handleAdd}>
            {added ? "به سبد اضافه شد ✓" : "افزودن به سبد خرید"}
          </Button>
          <Button variant="secondary" onClick={handleAdd}>
            خرید سریع
          </Button>
        </div>
      ) : product.stockStatus === "on_request" ? (
        <Button variant="secondary" className="mt-4 w-full" onClick={handleInquiry}>
          استعلام و سفارش
        </Button>
      ) : (
        <Button disabled className="mt-4 w-full">
          ناموجود
        </Button>
      )}

      <p className="mt-3 text-sm font-bold text-navy-800" aria-live="polite">
        جمع: {formatToman(total)}
      </p>
      {notice && <p className="mt-2 text-xs leading-6 text-accent-700">{notice}</p>}
    </div>
  );
}

export function ProductGallery({ productName }: { productName: string }) {
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`بزرگ‌نمایی تصویر ${productName}`}
        onClick={() => setZoomed(true)}
        className="flex h-64 w-full items-center justify-center rounded-card border border-navy-100 bg-surface transition-colors duration-fast hover:bg-navy-50 md:h-80"
      >
        <PackageIcon className="h-24 w-24 text-navy-200" />
      </button>
      <p className="mt-2 text-center text-xs text-muted">
        برای بزرگ‌نمایی کلیک کنید — تصاویر واقعی پس از ثبت محصولات جایگزین می‌شوند
      </p>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`تصویر ${productName}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/70 p-6"
          onClick={() => setZoomed(false)}
        >
          <div className="flex h-72 w-full max-w-md items-center justify-center rounded-panel bg-white md:h-96">
            <PackageIcon className="h-40 w-40 text-navy-200" />
          </div>
        </div>
      )}
    </>
  );
}
