"use client";

import { useCart } from "@/lib/cart-context";
import {
  FREE_SHIPPING_THRESHOLD,
  SAMPLE_DISCOUNT_CODES,
  SHIPPING_METHODS,
} from "@/lib/checkout-constants";
import {
  generateOrderCode,
  saveOrder,
  type OrderAddress,
} from "@/lib/orders";
import { formatToman } from "@/lib/types";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

const steps = ["اطلاعات گیرنده", "روش ارسال", "پرداخت"] as const;

const initialAddress: AddressForm = {
  fullName: "",
  mobile: "",
  province: "",
  city: "",
  postalCode: "",
  line: "",
};

type AddressForm = OrderAddress;

const fieldLabels: Record<keyof AddressForm, string> = {
  fullName: "نام و نام خانوادگی",
  mobile: "شماره موبایل",
  province: "استان",
  city: "شهر",
  postalCode: "کد پستی",
  line: "نشانی کامل",
};

export function CheckoutView() {
  const { items, subtotal, ready, clear } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState<AddressForm>(initialAddress);
  const [addressErrors, setAddressErrors] = useState<string[]>([]);
  const [shippingId, setShippingId] = useState(SHIPPING_METHODS[1].id);
  const [discountCode, setDiscountCode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const discount = useMemo(() => {
    const rule = SAMPLE_DISCOUNT_CODES[discountCode];
    if (!rule) return 0;
    return Math.min(Math.round((subtotal * rule.percent) / 100), rule.maxAmount);
  }, [discountCode, subtotal]);

  const shipping = SHIPPING_METHODS.find((m) => m.id === shippingId) ?? SHIPPING_METHODS[1];
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : shipping.cost;
  const total = Math.max(subtotal - discount, 0) + shippingCost;

  if (!ready) {
    return <div className="container-page py-10"><div className="skeleton h-40 w-full" /></div>;
  }

  if (items.length === 0) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-lg font-bold text-navy-800">سبد خرید خالی است</h1>
        <ButtonLink href="/cart" variant="ghost" className="mt-4">
          بازگشت به سبد خرید
        </ButtonLink>
      </div>
    );
  }

  function validateAddress(): boolean {
    const errors: string[] = [];
    if (address.fullName.trim().length < 3) errors.push("fullName");
    if (!/^09\d{9}$/.test(address.mobile.trim())) errors.push("mobile");
    if (address.province.trim() === "") errors.push("province");
    if (address.city.trim() === "") errors.push("city");
    if (!/^\d{10}$/.test(address.postalCode.trim())) errors.push("postalCode");
    if (address.line.trim().length < 10) errors.push("line");
    setAddressErrors(errors);
    return errors.length === 0;
  }

  function submitOrder() {
    setSubmitting(true);
    const order = {
      code: generateOrderCode(),
      createdAt: new Date().toISOString(),
      items: items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      totals: { subtotal, discount, shipping: shippingCost, total },
      shippingMethod: shipping.label,
      address: {
        fullName: address.fullName,
        mobile: address.mobile,
        province: address.province,
        city: address.city,
        postalCode: address.postalCode,
        line: address.line,
      },
      status: "awaiting_supply_confirmation" as const,
    };
    saveOrder(order);
    clear();
    router.push(`/order/success/${order.code}`);
  }

  const inputClasses = (field: keyof AddressForm) =>
    `h-11 w-full rounded-xl border bg-white px-3 text-sm outline-none transition-colors duration-fast focus:border-navy-400 ${
      addressErrors.includes(field) ? "border-red-400" : "border-navy-100"
    }`;

  return (
    <div className="container-page py-6">
      <h1 className="mb-4 text-xl font-bold text-navy-800">تسویه حساب</h1>

      <ol className="mb-6 flex items-center gap-2 text-xs md:text-sm">
        {steps.map((label, index) => (
          <li key={label} className="flex items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                index <= step ? "bg-accent text-white" : "bg-surface text-navy-400"
              }`}
            >
              {(index + 1).toLocaleString("fa-IR")}
            </span>
            <span className={index === step ? "font-bold text-navy-800" : "text-muted"}>
              {label}
            </span>
            {index < steps.length - 1 && <span className="mx-1 text-navy-200">—</span>}
          </li>
        ))}
      </ol>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {step === 0 && (
            <div className="rounded-card border border-navy-100 bg-white p-4 shadow-soft md:p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {(Object.keys(fieldLabels) as (keyof AddressForm)[]).map((field) => (
                  <div key={field} className={field === "line" ? "sm:col-span-2" : ""}>
                    <label className="mb-1.5 block text-xs font-medium text-navy-600">
                      {fieldLabels[field]}
                    </label>
                    <input
                      value={address[field]}
                      onChange={(e) =>
                        setAddress((current) => ({ ...current, [field]: e.target.value }))
                      }
                      inputMode={field === "mobile" || field === "postalCode" ? "numeric" : undefined}
                      dir={field === "line" ? "rtl" : undefined}
                      className={inputClasses(field)}
                    />
                    {addressErrors.includes(field) && (
                      <p className="mt-1 text-xs text-red-600">
                        {fieldLabels[field]} را به‌درستی وارد کنید.
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <Button
                className="mt-5"
                onClick={() => {
                  if (validateAddress()) setStep(1);
                }}
              >
                ادامه به روش ارسال
              </Button>
            </div>
          )}

          {step === 1 && (
            <div className="rounded-card border border-navy-100 bg-white p-4 shadow-soft md:p-5">
              <div className="space-y-3">
                {SHIPPING_METHODS.map((method) => (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 transition-colors duration-fast ${
                      shippingId === method.id
                        ? "border-accent bg-accent-50"
                        : "border-navy-100 hover:border-navy-200"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingId === method.id}
                        onChange={() => setShippingId(method.id)}
                        className="h-4 w-4 accent-accent"
                      />
                      <span className="font-medium text-navy-800">{method.label}</span>
                      <span className="text-xs text-muted">({method.eta})</span>
                    </span>
                    <span className="text-sm font-bold text-navy-800">
                      {subtotal >= FREE_SHIPPING_THRESHOLD ? "رایگان" : formatToman(method.cost)}
                    </span>
                  </label>
                ))}
              </div>
              <div className="mt-5 flex gap-2">
                <Button variant="ghost" onClick={() => setStep(0)}>
                  بازگشت
                </Button>
                <Button onClick={() => setStep(2)}>ادامه به پرداخت</Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="rounded-card border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-700">
                پرداخت آنلاین این نسخه آزمایشی است و هیچ مبلغی دریافت نمی‌شود؛ اتصال به
                درگاه پرداخت معتبر ایرانی پس از راه‌اندازی Backend (مرحله دوازدهم) انجام
                می‌شود. سفارش ثبت‌شده با وضعیت «در انتظار تأیید موجودی از تأمین‌کننده» ذخیره می‌شود.
              </div>

              <div className="rounded-card border border-navy-100 bg-white p-4 shadow-soft md:p-5">
                <h2 className="text-sm font-bold text-navy-800">اطلاعات سفارش</h2>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted">گیرنده</dt>
                    <dd>{address.fullName} — {address.mobile}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">نشانی</dt>
                    <dd className="max-w-xs text-left">
                      {address.province}، {address.city}، {address.line}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">روش ارسال</dt>
                    <dd>{shipping.label}</dd>
                  </div>
                </dl>
                <div className="mt-5 flex gap-2">
                  <Button variant="ghost" onClick={() => setStep(1)}>
                    بازگشت
                  </Button>
                  <Button disabled={submitting} onClick={submitOrder}>
                    ثبت سفارش و پرداخت
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-card border border-navy-100 bg-white p-4 shadow-soft lg:sticky lg:top-32">
          <h2 className="text-sm font-bold text-navy-800">خلاصه سفارش</h2>
          <ul className="mt-3 space-y-2 border-b border-navy-100 pb-3 text-xs text-navy-600">
            {items.map((item) => (
              <li key={item.productId} className="flex justify-between gap-2">
                <span className="line-clamp-1">
                  {item.name} × {item.quantity.toLocaleString("fa-IR")}
                </span>
                <span className="shrink-0">{formatToman(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">جمع کالاها</dt>
              <dd>{formatToman(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>تخفیف</dt>
                <dd>{formatToman(discount)}−</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted">ارسال</dt>
              <dd>{shippingCost === 0 ? "رایگان" : formatToman(shippingCost)}</dd>
            </div>
            <div className="flex justify-between border-t border-navy-100 pt-3 font-bold">
              <dt>مبلغ نهایی</dt>
              <dd className="text-navy-800">{formatToman(total)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[11px] leading-5 text-muted">
            کد تخفیف سبد خرید: اگر در سبد اعمال شده باشد، همین‌جا لحاظ می‌شود
            ({discount > 0 ? `کد ${discountCode}` : "بدون تخفیف"}).
          </p>
        </aside>
      </div>
    </div>
  );
}
