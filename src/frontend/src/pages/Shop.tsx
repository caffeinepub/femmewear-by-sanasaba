import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import { useState } from "react";
import { ProductCategory } from "../backend";
import type { Product } from "../backend";
import { ProductCard } from "../components/ProductCard";
import { useProductsByCategory } from "../hooks/useQueries";

const categories = [
  { label: "All", value: null },
  { label: "Lingerie", value: ProductCategory.lingerie },
  { label: "Night Suits", value: ProductCategory.nightsuit },
  { label: "Undergarments", value: ProductCategory.undergarment },
  { label: "Accessories", value: ProductCategory.other },
];

const SKELETON_KEYS = [
  "sk-0",
  "sk-1",
  "sk-2",
  "sk-3",
  "sk-4",
  "sk-5",
  "sk-6",
  "sk-7",
];

interface ShopProps {
  initialCategory?: string;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function Shop({
  initialCategory,
  onViewProduct,
  onAddToCart,
}: ShopProps) {
  // Map "accessories" URL param to "other" category value
  const resolvedInitial =
    initialCategory === "accessories"
      ? ProductCategory.other
      : (initialCategory as ProductCategory) || null;

  const [activeCategory, setActiveCategory] = useState<ProductCategory | null>(
    resolvedInitial,
  );

  const { data: products = [], isLoading } =
    useProductsByCategory(activeCategory);

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="font-body text-xs tracking-[0.25em] uppercase text-muted-foreground mb-2">
          Our Collection
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-primary">
          Shop All
        </h1>
      </motion.div>

      <div
        data-ocid="shop.tab"
        className="flex flex-wrap items-center justify-center gap-2 mb-10"
      >
        {categories.map((cat) => (
          <button
            type="button"
            key={cat.label}
            data-ocid="shop.filter.tab"
            onClick={() => setActiveCategory(cat.value)}
            className={`font-body text-xs tracking-widest uppercase px-4 py-2 border transition-colors ${
              activeCategory === cat.value
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-foreground hover:border-primary hover:text-primary"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div
          data-ocid="shop.loading_state"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {SKELETON_KEYS.map((k) => (
            <div key={k}>
              <Skeleton className="aspect-[4/5] w-full mb-3" />
              <Skeleton className="h-3 w-16 mx-auto mb-2" />
              <Skeleton className="h-4 w-32 mx-auto mb-2" />
              <Skeleton className="h-4 w-20 mx-auto" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div data-ocid="shop.empty_state" className="text-center py-20">
          <p className="font-display text-xl text-muted-foreground">
            No products found.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, idx) => (
            <ProductCard
              key={String(product.id)}
              product={product}
              index={idx}
              onViewDetails={onViewProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </main>
  );
}
