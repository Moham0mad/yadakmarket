import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/lib/types";

export function ProductSlider({ products }: { products: Product[] }) {
  return (
    <div className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0">
      {products.map((product) => (
        <div
          key={product.id}
          className="w-48 shrink-0 snap-start md:w-56"
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
