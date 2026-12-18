"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { ChevronDownIcon, FilterIcon } from "@/components/ui/Icons";
import {
  type Product,
  type SortOption,
  type StockStatus,
} from "@/lib/types";
import { useMemo, useState } from "react";

const PAGE_SIZE = 8;

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "cheapest", label: "ارزان‌ترین" },
  { value: "expensive", label: "گران‌ترین" },
  { value: "bestselling", label: "پرفروش‌ترین" },
  { value: "newest", label: "جدیدترین" },
];

const stockOptions: { value: StockStatus | "all"; label: string }[] = [
  { value: "all", label: "همه" },
  { value: "confirmed", label: "موجود" },
  { value: "on_request", label: "قابل سفارش (نیازمند استعلام)" },
];

interface FilterState {
  brands: string[];
  minPrice: string;
  maxPrice: string;
  stock: StockStatus | "all";
}

const emptyFilters: FilterState = { brands: [], minPrice: "", maxPrice: "", stock: "all" };

function applySort(products: Product[], sort: SortOption): Product[] {
  const list = [...products];
  switch (sort) {
    case "cheapest":
      return list.sort((a, b) => a.price - b.price);
    case "expensive":
      return list.sort((a, b) => b.price - a.price);
    case "bestselling":
      return list.sort((a, b) => b.salesCount - a.salesCount);
    case "newest":
      return list.reverse();
  }
}

function FilterFields({
  products,
  filters,
  onChange,
}: {
  products: Product[];
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}) {
  const brands = useMemo(
    () => [...new Set(products.map((p) => p.brand))],
    [products],
  );
  const maxBound = Math.max(...products.map((p) => p.price));

  function toggleBrand(brand: string) {
    const next = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onChange({ ...filters, brands: next });
  }

  const inputClasses =
    "h-10 w-full rounded-lg border border-navy-100 bg-white px-3 text-sm outline-none transition-colors duration-fast focus:border-navy-400";

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-bold text-navy-800">برند</legend>
        <div className="space-y-2">
          {brands.map((brand) => (
            <label
              key={brand}
              className="flex cursor-pointer items-center gap-2 text-sm text-navy-600"
            >
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-4 w-4 rounded accent-accent"
              />
              {brand}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-bold text-navy-800">محدوده قیمت (تومان)</legend>
        <div className="flex items-center gap-2">
          <input
            type="number"
            inputMode="numeric"
            aria-label="حداقل قیمت"
            placeholder="از"
            value={filters.minPrice}
            onChange={(e) => onChange({ ...filters, minPrice: e.target.value })}
            className={inputClasses}
          />
          <span className="text-muted">تا</span>
          <input
            type="number"
            inputMode="numeric"
            aria-label="حداکثر قیمت"
            placeholder={`تا ${maxBound.toLocaleString("fa-IR")}`}
            value={filters.maxPrice}
            onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
            className={inputClasses}
          />
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-bold text-navy-800">وضعیت موجودی</legend>
        <div className="space-y-2">
          {stockOptions.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2 text-sm text-navy-600"
            >
              <input
                type="radio"
                name="stock"
                checked={filters.stock === option.value}
                onChange={() => onChange({ ...filters, stock: option.value })}
                className="h-4 w-4 accent-accent"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => onChange(emptyFilters)}
        className="w-full"
      >
        حذف همه فیلترها
      </Button>
    </div>
  );
}

export function CategoryView({
  categoryName,
  products,
}: {
  categoryName: string;
  products: Product[];
}) {
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [sort, setSort] = useState<SortOption>("bestselling");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const min = Number(filters.minPrice) || 0;
    const max = Number(filters.maxPrice) || Infinity;
    const result = products.filter(
      (p) =>
        (filters.brands.length === 0 || filters.brands.includes(p.brand)) &&
        p.price >= min &&
        p.price <= max &&
        (filters.stock === "all" || p.stockStatus === filters.stock),
    );
    return applySort(result, sort);
  }, [products, filters, sort]);

  const visible = filtered.slice(0, visibleCount);

  const filterPanel = (
    <FilterFields products={products} filters={filters} onChange={setFilters} />
  );

  return (
    <div className="container-page py-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-navy-800">{categoryName}</h1>
          <p className="mt-1 text-xs text-muted">
            {filtered.length.toLocaleString("fa-IR")} قطعه — قیمت‌ها و موجودی نمایشی است
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            aria-expanded={mobileFiltersOpen}
            onClick={() => setMobileFiltersOpen((open) => !open)}
          >
            <FilterIcon className="h-4 w-4" />
            فیلترها
          </Button>
          <label className="flex items-center gap-2 text-sm text-muted">
            مرتب‌سازی:
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortOption);
                setVisibleCount(PAGE_SIZE);
              }}
              className="h-10 rounded-lg border border-navy-100 bg-white px-2 text-sm text-navy-800 outline-none transition-colors duration-fast focus:border-navy-400"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="flex gap-6">
        <aside className="hidden w-60 shrink-0 self-start rounded-card border border-navy-100 bg-white p-4 shadow-soft lg:block">
          {filterPanel}
        </aside>

        <div className="min-w-0 flex-1">
          {mobileFiltersOpen && (
            <div className="mb-4 rounded-card border border-navy-100 bg-white p-4 shadow-soft lg:hidden">
              {filterPanel}
            </div>
          )}

          {visible.length === 0 ? (
            <div className="rounded-card border border-navy-100 bg-white p-10 text-center shadow-soft">
              <p className="text-sm text-muted">
                قطعه‌ای با این فیلترها پیدا نشد.
              </p>
              <Button
                variant="ghost"
                size="sm"
                className="mt-4"
                onClick={() => setFilters(emptyFilters)}
              >
                حذف فیلترها
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {visible.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div className="mt-6 text-center">
                  <Button
                    variant="secondary"
                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  >
                    نمایش بیشتر
                    <ChevronDownIcon className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
