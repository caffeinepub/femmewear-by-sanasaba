import { Heart, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend";
import { useCart } from "../context/CartContext";
import { formatPKR, getProductImage } from "../utils/format";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState("");
  const { addItem } = useCart();

  function handleAddToCart() {
    if (!product) return;
    if (product.sizesAvailable.length > 0 && !selectedSize) {
      toast.error("Please select a size");
      return;
    }
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize || "Free Size",
      quantity: 1,
      imageUrl: getProductImage(product.imageUrl, product.category),
    });
    toast.success(`${product.name} added to cart!`);
    onClose();
  }

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/50 cursor-default"
            onClick={onClose}
            aria-label="Close modal"
            tabIndex={-1}
          />
          <motion.div
            data-ocid="product.modal"
            className="relative bg-card z-10 max-w-3xl w-full max-h-[90vh] overflow-auto shadow-2xl"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              type="button"
              data-ocid="product.close_button"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 bg-muted">
                <img
                  src={getProductImage(product.imageUrl, product.category)}
                  alt={product.name}
                  className="w-full h-72 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col">
                <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2">
                  {product.category}
                </p>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
                  {product.name}
                </h2>
                <p className="font-body text-xl font-bold text-primary mb-4">
                  {formatPKR(product.price)}
                </p>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
                  {product.description}
                </p>

                {product.sizesAvailable.length > 0 && (
                  <div className="mb-6">
                    <p className="font-body text-xs tracking-widest uppercase font-semibold mb-2">
                      Size:{" "}
                      <span className="text-primary">
                        {selectedSize || "Select"}
                      </span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.sizesAvailable.map((size) => (
                        <button
                          type="button"
                          key={size}
                          data-ocid="product.toggle"
                          onClick={() => setSelectedSize(size)}
                          className={`font-body text-xs font-medium px-3.5 py-2 border transition-colors ${
                            selectedSize === size
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border text-foreground hover:border-primary"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-3 mt-auto">
                  {product.inStock ? (
                    <button
                      type="button"
                      data-ocid="product.submit_button"
                      onClick={handleAddToCart}
                      className="flex-1 bg-primary text-primary-foreground font-body text-xs tracking-widest uppercase py-3.5 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                    >
                      <ShoppingBag className="w-4 h-4" /> Add to Cart
                    </button>
                  ) : (
                    <span className="flex-1 text-center font-body text-sm text-muted-foreground border border-border py-3.5">
                      Out of Stock
                    </span>
                  )}
                  <button
                    type="button"
                    data-ocid="product.secondary_button"
                    className="p-3.5 border border-border text-foreground hover:text-primary hover:border-primary transition-colors"
                    aria-label="Add to wishlist"
                  >
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
