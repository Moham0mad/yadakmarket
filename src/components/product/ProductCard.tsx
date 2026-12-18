"use client";

import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/Button";
import { PackageIcon } from "@/components/ui/Icons";
import { StockBadge } from "@/components/ui/StockBadge";
import { discountPercent, formatToman, type Product } from "@/lib/types";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

function AddToCartArea({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (product.stockStatus === "confirmed") {
    return (
      <Button
        size="sm"
        variant={added ? "secondary" : "primary"}
        className="w-full"
        aria-label={`افزودن ${product.name} به سبد خرید`}
        onClick={() => {
          addItem(product);
          setAdded(true);
          if (timerRef.current) clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => setAdded(false), 2000);
        }}
      >
        {added ? "به سبد اضافه شد ✓" : "افزودن به سبد"}
      </Button>
    );
  }
  if (product.stockStatus === "on_request") {
    return (
      <Link
        href={`/product/${product.slug}`}
        className="inline-flex h-9 w-full items-center justify-center rounded-lg border border-navy-200 bg-white px-3 text-xs font-medium text-navy-800 transition-colors duration-fast hover:border-navy-400 hover:bg-navy-50"
      >
        استعلام و سفارش
      </Link>
    );
  }
  return (
    <Button size="sm" variant="ghost" disabled className="w-full">
      ناموجود
    </Button>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const discount = discountPercent(product.price, product.oldPrice);

  return (
    <div className="group flex h-full flex-col rounded-card border border-navy-100 bg-white shadow-soft transition-shadow duration-fast hover:shadow-card">
      <Link
        href={`/product/${product.slug}`}
        className="relative flex h-36 items-center justify-center rounded-t-card bg-surface md:h-40"
      >
        <PackageIcon className="h-14 w-14 text-navy-200 transition-colors duration-fast group-hover:text-navy-400" />
        {discount && (
          <span className="absolute right-2 top-2 rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-white">
            {discount.toLocaleString("fa-IR")}٪ تخفیف
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-3">
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-2 min-h-10 text-sm font-medium leading-6 text-navy-800 transition-colors duration-fast hover:text-accent"
        >
          {product.name}
        </Link>

        <p className="text-xs text-muted">
          برند: {product.brand} · کد فنی: <span dir="ltr">{product.partCode}</span>
        </p>

        <StockBadge status={product.stockStatus} />

        <div className="mt-auto space-y-2.5 pt-1">
          <div className="flex items-end justify-between gap-2">
            {product.oldPrice && (
              <span className="text-xs text-muted line-through">
                {formatToman(product.oldPrice)}
              </span>
            )}
            <span className="text-sm font-bold text-navy-800">
              {formatToman(product.price)}
            </span>
          </div>
          <AddToCartArea product={product} />
        </div>
      </div>
    </div>
  );
}
