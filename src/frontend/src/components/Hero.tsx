import { motion } from "motion/react";

interface HeroProps {
  onShopNow: () => void;
}

export function Hero({ onShopNow }: HeroProps) {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ minHeight: 520 }}
    >
      <img
        src="/assets/generated/hero-banner.dim_1400x600.jpg"
        alt="FemmeWear hero banner"
        className="w-full h-[520px] md:h-[600px] object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 w-full">
          <motion.div
            className="max-w-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="font-body text-xs tracking-[0.25em] uppercase text-white/80 mb-3">
              New Season Collection
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Indulge in
              <br />
              Elegance
            </h1>
            <p className="font-body text-base text-white/85 mb-8 leading-relaxed">
              Discover our curated collection of premium lingerie, night suits,
              and intimate wear crafted for the modern woman.
            </p>
            <button
              type="button"
              data-ocid="hero.primary_button"
              onClick={onShopNow}
              className="inline-block bg-white text-foreground font-body text-xs font-semibold tracking-[0.2em] uppercase px-8 py-3.5 border border-white hover:bg-transparent hover:text-white transition-colors duration-300"
            >
              SHOP THE COLLECTION
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
