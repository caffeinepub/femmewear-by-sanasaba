import { SiFacebook, SiInstagram, SiPinterest } from "react-icons/si";

const year = new Date().getFullYear();
const hostname = typeof window !== "undefined" ? window.location.hostname : "";

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const customerCareItems: { label: string; page: string }[] = [
    { label: "Size Guide", page: "customer-care" },
    { label: "Shipping & Returns", page: "customer-care" },
    { label: "Track My Order", page: "customer-care" },
    { label: "FAQs", page: "customer-care" },
    { label: "Contact Us", page: "about" },
  ];

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Shop */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase font-semibold text-foreground mb-4">
              SHOP
            </h4>
            <ul className="space-y-2">
              {[
                "New Arrivals",
                "Lingerie",
                "Night Suits",
                "Undergarments",
                "Sale",
              ].map((item) => (
                <li key={item}>
                  <span className="font-body text-sm text-muted-foreground cursor-default">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase font-semibold text-foreground mb-4">
              CUSTOMER CARE
            </h4>
            <ul className="space-y-2">
              {customerCareItems.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    data-ocid={`footer.${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.link`}
                    onClick={() => onNavigate?.(item.page)}
                    className="font-body text-sm text-muted-foreground hover:text-primary transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase font-semibold text-foreground mb-4">
              ABOUT FEMMEWEAR
            </h4>
            <ul className="space-y-2">
              {["Our Story", "Sustainability", "Press", "Careers", "Blog"].map(
                (item) => (
                  <li key={item}>
                    <span className="font-body text-sm text-muted-foreground cursor-default">
                      {item}
                    </span>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase font-semibold text-foreground mb-4">
              FOLLOW US
            </h4>
            <div className="flex gap-4 mb-2">
              <a
                href="https://instagram.com/Sanasabacollection"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                data-ocid="footer.instagram.link"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <SiPinterest className="w-5 h-5" />
              </a>
            </div>
            <p className="font-body text-xs text-primary font-medium mb-2">
              @Sanasabacollection
            </p>
            <p className="font-body text-xs text-muted-foreground leading-relaxed">
              Stay connected for new arrivals, exclusive offers &amp; behind the
              scenes.
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <span className="font-display text-lg font-bold text-primary">
              FemmeWear
            </span>
            <span className="font-body text-xs text-muted-foreground ml-2">
              by sanasaba
            </span>
          </div>
          <p className="font-body text-xs text-muted-foreground text-center">
            © {year}. Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
