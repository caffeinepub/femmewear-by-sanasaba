import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Product } from "../backend";
import { Hero } from "../components/Hero";
import { ProductCard } from "../components/ProductCard";
import {
  useAllProducts,
  useNewArrivals,
  useSeedProducts,
} from "../hooks/useQueries";

interface HomeProps {
  onShopNow: () => void;
  onShopAccessories: () => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const SKELETON_KEYS = ["sk-0", "sk-1", "sk-2", "sk-3"];

const ACCESSORIES = [
  {
    emoji: "🎀",
    title: "Bralettes",
    desc: "Soft, wireless comfort for everyday wear",
  },
  {
    emoji: "✨",
    title: "Shapewear",
    desc: "Smooth and sculpt your silhouette",
  },
  {
    emoji: "💫",
    title: "Garters",
    desc: "Elegant lace garters for every occasion",
  },
  {
    emoji: "🧦",
    title: "Hosiery",
    desc: "Sheer stockings and tights in all styles",
  },
  {
    emoji: "🌸",
    title: "Robes",
    desc: "Luxurious robes for mornings and evenings",
  },
  {
    emoji: "🖤",
    title: "Body Stockings",
    desc: "Full-body fishnet and lace bodysuits",
  },
];

export function Home({
  onShopNow,
  onShopAccessories,
  onViewProduct,
  onAddToCart,
}: HomeProps) {
  const { data: newArrivals = [], isLoading: loadingArrivals } =
    useNewArrivals();
  const { data: allProducts = [], isLoading: loadingAll } = useAllProducts();
  const seedMutation = useSeedProducts();
  const seededRef = useRef(false);

  useEffect(() => {
    if (
      !loadingAll &&
      allProducts.length === 0 &&
      !seedMutation.isPending &&
      !seededRef.current
    ) {
      seededRef.current = true;
      seedMutation.mutate();
    }
  }, [
    loadingAll,
    allProducts.length,
    seedMutation.isPending,
    seedMutation.mutate,
  ]);

  return (
    <main>
      <Hero onShopNow={onShopNow} />

      {/* New Arrivals */}
      <section id="new-arrivals" className="py-16 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="font-body text-xs tracking-[0.25em] uppercase text-muted-foreground mb-2">
            Just In
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
            New Arrivals
          </h2>
        </motion.div>

        {loadingArrivals || seedMutation.isPending ? (
          <div
            data-ocid="new_arrivals.loading_state"
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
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
        ) : newArrivals.length === 0 ? (
          <div
            data-ocid="new_arrivals.empty_state"
            className="text-center py-12 text-muted-foreground font-body"
          >
            No new arrivals at the moment.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.slice(0, 8).map((product, idx) => (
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

        <div className="text-center mt-10">
          <button
            type="button"
            data-ocid="new_arrivals.primary_button"
            onClick={onShopNow}
            className="font-body text-xs tracking-widest uppercase px-10 py-3.5 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            VIEW ALL
          </button>
        </div>
      </section>

      {/* Category Tiles */}
      <section className="py-4 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Shop by Category
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "Lingerie",
                subtitle: "Lace, satin & more",
                img: "/assets/generated/category-lingerie.dim_700x500.jpg",
              },
              {
                title: "Nightwear",
                subtitle: "Sleep in luxury",
                img: "/assets/generated/category-nightwear.dim_700x500.jpg",
              },
            ].map((cat, idx) => (
              <motion.button
                type="button"
                key={cat.title}
                data-ocid={`category.item.${idx + 1}`}
                className="relative group overflow-hidden text-left"
                style={{ height: 420 }}
                initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                onClick={() => onShopNow()}
              >
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
                  <p className="font-body text-xs tracking-[0.25em] uppercase text-white/80 mb-2">
                    {cat.subtitle}
                  </p>
                  <h3 className="font-display text-3xl md:text-4xl font-bold mb-5">
                    {cat.title}
                  </h3>
                  <span
                    data-ocid={`category.primary_button.${idx + 1}`}
                    className="font-body text-xs tracking-widest uppercase px-6 py-2.5 border border-white text-white group-hover:bg-white group-hover:text-foreground transition-colors"
                  >
                    Explore Now
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Lingerie Accessories */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="font-body text-xs tracking-[0.25em] uppercase text-muted-foreground mb-2">
              Complete Your Look
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Lingerie Accessories
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {ACCESSORIES.map((item, idx) => (
              <motion.button
                type="button"
                key={item.title}
                data-ocid={`accessories.item.${idx + 1}`}
                className="group flex flex-col items-center text-center p-6 md:p-8 border border-border bg-background hover:border-primary hover:shadow-md transition-all rounded-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                onClick={() => onShopAccessories()}
              >
                <span className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">
                  {item.emoji}
                </span>
                <h3 className="font-display text-lg font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-10"
          >
            <button
              type="button"
              data-ocid="accessories.primary_button"
              onClick={onShopAccessories}
              className="font-body text-xs tracking-widest uppercase px-10 py-3.5 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              Shop Accessories
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
