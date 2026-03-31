import { Badge } from "@/components/ui/badge";
import { Heart, Menu, Search, Shield, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useIsAdmin } from "../hooks/useQueries";

interface HeaderProps {
  onNavigate: (page: string) => void;
  onCartOpen: () => void;
  onSearchOpen: () => void;
}

const navLinks = [
  { label: "NEW ARRIVALS", page: "home", section: "new-arrivals" },
  { label: "LINGERIE", page: "shop", category: "lingerie" },
  { label: "NIGHTWEAR", page: "shop", category: "nightsuit" },
  { label: "UNDERGARMENTS", page: "shop", category: "undergarment" },
  { label: "SALE", page: "sale" },
  { label: "ABOUT", page: "about" },
];

export function Header({ onNavigate, onCartOpen, onSearchOpen }: HeaderProps) {
  const { totalCount } = useCart();
  const { data: isAdmin } = useIsAdmin();
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleNavClick(link: (typeof navLinks)[0]) {
    if (link.section) {
      onNavigate("home");
      setTimeout(() => {
        document
          .getElementById(link.section!)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else if (link.category) {
      onNavigate(`shop?category=${link.category}`);
    } else {
      onNavigate(link.page);
    }
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-secondary border-b border-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Brand */}
          <button
            type="button"
            data-ocid="brand.link"
            onClick={() => onNavigate("home")}
            className="flex flex-col items-start leading-none group"
          >
            <span className="font-display text-xl md:text-2xl font-bold text-primary tracking-tight group-hover:opacity-80 transition-opacity">
              FemmeWear
            </span>
            <span className="font-body text-[10px] text-muted-foreground tracking-widest uppercase">
              by sanasaba
            </span>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                onClick={() => handleNavClick(link)}
                className="font-body text-xs font-medium tracking-widest text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            ))}
            {isAdmin && (
              <button
                type="button"
                data-ocid="nav.admin.link"
                onClick={() => onNavigate("admin")}
                className="font-body text-xs font-medium tracking-widest text-primary flex items-center gap-1 hover:opacity-80 transition-opacity"
              >
                <Shield className="w-3 h-3" />
                ADMIN
              </button>
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              data-ocid="search.button"
              onClick={onSearchOpen}
              className="p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              data-ocid="wishlist.button"
              className="hidden sm:flex p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
            </button>
            <button
              type="button"
              data-ocid="cart.button"
              onClick={onCartOpen}
              className="relative p-2 text-foreground hover:text-primary transition-colors"
              aria-label={`Cart, ${totalCount} items`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground">
                  {totalCount}
                </Badge>
              )}
            </button>
            <button
              type="button"
              className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-secondary border-t border-border px-4 pb-4">
          <nav className="flex flex-col gap-3 pt-3">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNavClick(link)}
                className="text-left font-body text-sm font-medium tracking-widest text-foreground hover:text-primary transition-colors py-1"
              >
                {link.label}
              </button>
            ))}
            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  onNavigate("admin");
                  setMobileOpen(false);
                }}
                className="text-left font-body text-sm font-medium tracking-widest text-primary flex items-center gap-1 py-1"
              >
                <Shield className="w-3 h-3" /> ADMIN
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
