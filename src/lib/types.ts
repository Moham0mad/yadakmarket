export type StockStatus = "confirmed" | "on_request" | "unavailable";

export type CategoryIconName =
  | "engine"
  | "brake"
  | "suspension"
  | "electric"
  | "filters"
  | "body"
  | "consumables"
  | "gearbox"
  | "cooling";

export type SortOption = "cheapest" | "expensive" | "bestselling" | "newest";

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: CategoryIconName;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
}

export interface VehicleModel {
  id: string;
  name: string;
  years: number[];
  trims: string[];
}

export interface VehicleMake {
  id: string;
  name: string;
  models: VehicleModel[];
}

export interface CompatibleVehicle {
  make: string;
  model: string;
  yearFrom: number;
  yearTo: number;
  trim?: string;
  source: "catalog" | "supplier-verified";
}

export interface SpecItem {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  partCode: string;
  categorySlug: string;
  price: number;
  oldPrice?: number;
  stockStatus: StockStatus;
  leadTimeDays?: number;
  warranty: boolean;
  description: string;
  specs: SpecItem[];
  compatibleVehicles: CompatibleVehicle[];
  salesCount: number;
}

export interface Review {
  id: string;
  author: string;
  vehicle: string;
  text: string;
  rating: number;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  readMinutes: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export function formatToman(value: number): string {
  return `${value.toLocaleString("fa-IR")} تومان`;
}

export function discountPercent(price: number, oldPrice?: number): number | null {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}
