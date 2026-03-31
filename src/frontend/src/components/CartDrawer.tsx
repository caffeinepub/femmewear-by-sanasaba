import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { formatPKR } from "../utils/format";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  function handleCheckout() {
    clearCart();
    setCheckedOut(true);
    toast.success("Order placed! Thank you for shopping with FemmeWear.");
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            data-ocid="cart.panel"
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-card z-50 flex flex-col shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border bg-secondary">
              <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" /> Your Cart
              </h2>
              <button
                type="button"
                data-ocid="cart.close_button"
                onClick={onClose}
                className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {checkedOut ? (
              <div
                data-ocid="cart.success_state"
                className="flex-1 flex flex-col items-center justify-center p-8 text-center"
              >
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="font-display text-xl font-semibold text-primary mb-2">
                  Thank You!
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
                  Your order has been placed successfully. We'll send you a
                  confirmation soon!
                </p>
                <button
                  type="button"
                  data-ocid="cart.secondary_button"
                  onClick={() => {
                    setCheckedOut(false);
                    onClose();
                  }}
                  className="font-body text-xs tracking-widest uppercase px-6 py-3 border border-border text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            ) : items.length === 0 ? (
              <div
                data-ocid="cart.empty_state"
                className="flex-1 flex flex-col items-center justify-center p-8 text-center"
              >
                <ShoppingBag className="w-12 h-12 text-muted-foreground mb-4" />
                <h3 className="font-display text-lg text-foreground mb-2">
                  Your cart is empty
                </h3>
                <p className="font-body text-sm text-muted-foreground mb-6">
                  Add some beautiful pieces to get started.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="font-body text-xs tracking-widest uppercase px-6 py-3 bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  Shop Now
                </button>
              </div>
            ) : (
              <>
                {/* Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {items.map((item, idx) => (
                    <div
                      key={`${item.productId}-${item.size}`}
                      data-ocid={`cart.item.${idx + 1}`}
                      className="flex gap-3"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-16 h-20 object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-body text-sm font-medium text-foreground truncate">
                          {item.name}
                        </h4>
                        <p className="font-body text-xs text-muted-foreground mb-1">
                          Size: {item.size}
                        </p>
                        <p className="font-body text-sm font-semibold text-primary">
                          {formatPKR(item.price)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            data-ocid={`cart.secondary_button.${idx + 1}`}
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.size,
                                item.quantity - 1,
                              )
                            }
                            className="p-1 border border-border hover:border-primary transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-body text-sm w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            data-ocid={`cart.primary_button.${idx + 1}`}
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.size,
                                item.quantity + 1,
                              )
                            }
                            className="p-1 border border-border hover:border-primary transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            data-ocid={`cart.delete_button.${idx + 1}`}
                            onClick={() =>
                              removeItem(item.productId, item.size)
                            }
                            className="ml-auto p-1 text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t border-border px-6 py-5 bg-secondary">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-body text-sm text-muted-foreground">
                      Subtotal
                    </span>
                    <span className="font-body text-base font-bold text-primary">
                      {formatPKR(subtotal)}
                    </span>
                  </div>
                  <button
                    type="button"
                    data-ocid="cart.submit_button"
                    onClick={handleCheckout}
                    className="w-full bg-primary text-primary-foreground font-body text-xs tracking-widest uppercase py-4 hover:opacity-90 transition-opacity"
                  >
                    PROCEED TO CHECKOUT
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
