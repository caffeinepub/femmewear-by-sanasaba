import { Eye, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "../backend";
import { formatPKR, getProductImage } from "../utils/format";

interface ProductCardProps {
  product: Product;
  index?: number;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({
  product,
  index = 0,
  onViewDetails,
  onAddToCart,
}: ProductCardProps) {
  const imgSrc = getProductImage(product.imageUrl, product.category, index);

  return (
    <motion.div
      data-ocid={`product.item.${index + 1}`}
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      {/* Image container */}
      <div className="relative overflow-hidden bg-muted aspect-[4/5] mb-3">
        <img
          src={imgSrc}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.isNewArrival && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground font-body text-[10px] tracking-widest uppercase px-2.5 py-1">
            New
          </span>
        )}
        {!product.inStock && (
          <span className="absolute top-3 right-3 bg-muted text-muted-foreground font-body text-[10px] tracking-widest uppercase px-2.5 py-1">
            Sold Out
          </span>
        )}
        {/* Hover actions */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex">
          <button
            type="button"
            data-ocid={`product.edit_button.${index + 1}`}
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className="flex-1 bg-white/90 text-foreground font-body text-xs tracking-widest uppercase py-3 flex items-center justify-center gap-1.5 hover:bg-white transition-colors"
          >
            <Eye className="w-3.5 h-3.5" /> Quick View
          </button>
          {product.inStock && (
            <button
              type="button"
              data-ocid={`product.secondary_button.${index + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="flex-1 bg-primary text-primary-foreground font-body text-xs tracking-widest uppercase py-3 flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Add
            </button>
          )}
        </div>
      </div>
      {/* Info */}
      <button
        type="button"
        className="w-full text-center"
        onClick={() => onViewDetails(product)}
      >
        <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-1">
          {product.category}
        </p>
        <h3 className="font-display text-base font-medium text-foreground mb-1 truncate">
          {product.name}
        </h3>
        <p className="font-body text-sm font-semibold text-primary">
          {formatPKR(product.price)}
        </p>
      </button>
    </motion.div>
  );
}
