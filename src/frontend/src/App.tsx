import { Toaster } from "@/components/ui/sonner";
import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "./backend";
import { CartDrawer } from "./components/CartDrawer";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { ProductModal } from "./components/ProductModal";
import { SearchOverlay } from "./components/SearchOverlay";
import { CartProvider } from "./context/CartContext";
import { useCart } from "./context/CartContext";
import { Admin } from "./pages/Admin";
import { CustomerCare } from "./pages/CustomerCare";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";

function AboutPage({ onShopNow }: { onShopNow: () => void }) {
  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8591217366",
      href: "tel:+918591217366",
    },
    {
      icon: Mail,
      label: "Email",
      value: "sanasabacollection@gmail.com",
      href: "mailto:sanasabacollection@gmail.com",
    },
    {
      icon: MapPin,
      label: "Address",
      value:
        "69/9A Tohid Mention, First Floor above Patel Rumal House, Muhammad Ali Road, Mumbai, Maharashtra 400003",
      href: "https://maps.google.com/?q=Muhammad+Ali+Road+Mumbai",
    },
  ];

  return (
    <main className="max-w-3xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <p className="font-body text-xs tracking-[0.25em] uppercase text-muted-foreground mb-2">
          Our Story
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
          About Us
        </h1>
        <p className="font-body text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto">
          FemmeWear by sanasaba — crafting premium intimate wear that celebrates
          femininity with elegance and confidence. Every piece is designed with
          love, care, and attention to the modern woman&apos;s needs.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mb-12"
      >
        <h2 className="font-display text-2xl font-bold text-primary text-center mb-6">
          Get in Touch
        </h2>
        <div className="flex flex-col gap-4">
          {contactInfo.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.label === "Address" ? "_blank" : undefined}
              rel="noreferrer"
              className="flex items-start gap-4 p-5 border border-border hover:border-primary hover:bg-primary/5 transition-colors rounded-sm group"
            >
              <span className="mt-0.5 p-2 bg-primary/10 rounded-sm group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-5 h-5 text-primary" />
              </span>
              <div>
                <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-1">
                  {item.label}
                </p>
                <p className="font-body text-foreground">{item.value}</p>
              </div>
            </a>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <button
          type="button"
          data-ocid="about.primary_button"
          onClick={onShopNow}
          className="font-body text-xs tracking-widest uppercase px-10 py-3.5 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
        >
          Shop Now
        </button>
      </motion.div>
    </main>
  );
}

function AppContent() {
  const [page, setPage] = useState<string>("home");
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { addItem } = useCart();

  function navigate(to: string) {
    setPage(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleAddToCart(product: Product) {
    if (product.sizesAvailable.length > 0) {
      setSelectedProduct(product);
    } else {
      addItem({
        productId: product.id,
        name: product.name,
        price: product.price,
        size: "Free Size",
        quantity: 1,
        imageUrl: product.imageUrl,
      });
      toast.success(`${product.name} added to cart!`);
    }
  }

  const currentPage = page.split("?")[0];
  const pageParams = page.includes("?")
    ? new URLSearchParams(page.split("?")[1])
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header
        onNavigate={navigate}
        onCartOpen={() => setCartOpen(true)}
        onSearchOpen={() => setSearchOpen(true)}
      />

      <div className="flex-1">
        {currentPage === "home" && (
          <Home
            onShopNow={() => navigate("shop")}
            onShopAccessories={() => navigate("shop?category=accessories")}
            onViewProduct={setSelectedProduct}
            onAddToCart={handleAddToCart}
          />
        )}
        {currentPage === "shop" && (
          <Shop
            initialCategory={pageParams?.get("category") || undefined}
            onViewProduct={setSelectedProduct}
            onAddToCart={handleAddToCart}
          />
        )}
        {currentPage === "admin" && <Admin onBack={() => navigate("home")} />}
        {currentPage === "about" && (
          <AboutPage onShopNow={() => navigate("shop")} />
        )}
        {currentPage === "customer-care" && (
          <CustomerCare onShopNow={() => navigate("shop")} />
        )}
        {currentPage === "sale" && (
          <div className="max-w-2xl mx-auto px-4 py-24 text-center">
            <h1 className="font-display text-4xl font-bold text-primary mb-4 capitalize">
              Sale
            </h1>
            <p className="font-body text-muted-foreground">
              Check back soon for exciting sale offers and exclusive deals!
            </p>
            <button
              type="button"
              onClick={() => navigate("shop")}
              className="mt-8 font-body text-xs tracking-widest uppercase px-8 py-3.5 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              Shop Now
            </button>
          </div>
        )}
      </div>

      <Footer onNavigate={navigate} />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onViewProduct={setSelectedProduct}
        onAddToCart={handleAddToCart}
      />
      <Toaster position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
