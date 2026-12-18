/**
 * مقادیر نمایشی برای توسعه رابط کاربری.
 * هزینه ارسال و کدهای تخفیف واقعی پس از اتصال Backend از سرور خوانده می‌شوند.
 */
export const FREE_SHIPPING_THRESHOLD = 5_000_000;

export interface ShippingMethod {
  id: string;
  label: string;
  cost: number;
  eta: string;
}

export const SHIPPING_METHODS: ShippingMethod[] = [
  { id: "peyk", label: "پیک (تهران)", cost: 65_000, eta: "همان روز" },
  { id: "post", label: "پست پیشتاز", cost: 89_000, eta: "۲ تا ۴ روز کاری" },
  { id: "tipax", label: "تیپاکس", cost: 120_000, eta: "۱ تا ۳ روز کاری" },
];

export const SAMPLE_DISCOUNT_CODES: Record<string, { percent: number; maxAmount: number }> = {
  YADAK10: { percent: 10, maxAmount: 500_000 },
};
