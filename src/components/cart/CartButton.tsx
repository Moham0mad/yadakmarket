"use client";

import { useCart } from "@/lib/cart-context";
import { CartIcon } from "@/components/ui/Icons";
import Link from "next/link";

export function CartButton() {
  const { count } = useCart();

  return (
    <Link
      href="/cart"
      aria-label={`سبد خرید، ${count.toLocaleString("fa-IR")} قطعه`}
      className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white transition-colors duration-fast hover:bg-accent-600"
    >
      <CartIcon className="h-5 w-5" />
      <span className="absolute -left-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-navy-800 text-[10px] font-bold">
        {count.toLocaleString("fa-IR")}
      </span>
    </Link>
  );
}
