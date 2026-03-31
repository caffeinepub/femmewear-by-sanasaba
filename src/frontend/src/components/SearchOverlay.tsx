import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Product } from "../backend";
import { useSearchProducts } from "../hooks/useQueries";
import { ProductCard } from "./ProductCard";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function SearchOverlay({
  open,
  onClose,
  onViewProduct,
  onAddToCart,
}: SearchOverlayProps) {
  const [term, setTerm] = useState("");
  const { data: results = [], isLoading } = useSearchProducts(term);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-card"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.25 }}
        >
          <div className="max-w-3xl mx-auto px-4 pt-12 pb-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-2xl font-semibold text-primary">
                Search
              </h2>
              <button
                type="button"
                data-ocid="search.close_button"
                onClick={onClose}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                ref={inputRef}
                data-ocid="search.input"
                type="text"
                placeholder="Search for lingerie, nightwear..."
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 border border-border bg-background font-body text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            {isLoading && (
              <div
                data-ocid="search.loading_state"
                className="text-center py-8 text-muted-foreground font-body text-sm"
              >
                Searching...
              </div>
            )}
            {!isLoading && term && results.length === 0 && (
              <div
                data-ocid="search.empty_state"
                className="text-center py-8 text-muted-foreground font-body text-sm"
              >
                No products found for "{term}"
              </div>
            )}
            {results.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {results.slice(0, 6).map((product, idx) => (
                  <ProductCard
                    key={String(product.id)}
                    product={product}
                    index={idx}
                    onViewDetails={(p) => {
                      onViewProduct(p);
                      onClose();
                    }}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
