import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TouchEvent, useEffect, useRef, useState } from 'react';
import { GarmentSize, Language, Product } from '../types/store';
import { formatBDT } from '../utils/pricing';

interface FeaturedPromoStripProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAddSize: (product: Product, size: GarmentSize, colorName: string) => void;
  lang: Language;
}

export function FeaturedPromoStrip({
  products,
  onSelectProduct,
  onQuickAddSize,
  lang,
}: FeaturedPromoStripProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  const count = products.length;

  useEffect(() => {
    if (count <= 1 || paused) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % count);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [count, paused]);

  if (count === 0) return null;

  const product = products[index % count];

  const goNextRight = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % count);
  };

  const goPrevLeft = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + count) % count);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
    setPaused(true);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    const delta = touchDeltaX.current;
    if (delta > 35) {
      // Swiped right
      goNextRight();
    } else if (delta < -35) {
      // Swiped left
      goPrevLeft();
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
    setPaused(false);
  };

  // Variants: direction 1 glides product rightward (enters from left -> exits right)
  const slideVariants = {
    enter: (dir: 1 | -1) => ({
      x: dir > 0 ? -48 : 48,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: 1 | -1) => ({
      x: dir > 0 ? 48 : -48,
      opacity: 0,
    }),
  };

  return (
    <section
      aria-label="Featured Jacket Spotlight"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative bg-[#F6F4EB] border border-[#E5E7EB] rounded-xl overflow-hidden touch-pan-y select-none"
    >
      <div className="px-4 py-3.5 sm:px-7 sm:py-5">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={product.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-12 gap-4 sm:gap-8 items-center"
          >
            {/* Left Side: Product Description */}
            <div className="col-span-7 sm:col-span-8 flex flex-col justify-between gap-2 sm:gap-3 min-w-0">
              <div className="space-y-1 sm:space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-medium text-[#6B7280]">
                  <span className="text-[#EA580C] font-semibold">{product.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{product.sku}</span>
                  {product.onSale && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#3F6212] font-semibold">
                        -{product.discountPercent}% OFF
                      </span>
                    </>
                  )}
                </div>

                <h2 className="font-display text-sm sm:text-xl font-bold text-[#111315] leading-snug truncate">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="hover:underline text-left cursor-pointer truncate max-w-full"
                  >
                    {product.name}
                  </button>
                </h2>

                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed line-clamp-2 max-w-2xl">
                  {product.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex items-baseline gap-1.5 tabular-nums">
                    <span className="font-display text-base sm:text-xl font-bold text-[#111315]">
                      {formatBDT(product.price)}
                    </span>
                    {product.onSale && (
                      <span className="text-[11px] sm:text-xs text-[#9CA3AF] line-through">
                        {formatBDT(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onQuickAddSize(product, 'L', product.colorway)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-semibold text-white bg-[#111315] hover:bg-[#EB4D4B] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'অর্ডার করুন' : 'Buy Now'}</span>
                  </button>
                </div>

                {/* Prev / Next Controls + Dots */}
                <div className="hidden sm:flex items-center gap-2">
                  <div className="flex items-center gap-1 mr-1">
                    {products.slice(0, 6).map((p, i) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setDirection(i >= index ? 1 : -1);
                          setIndex(i);
                        }}
                        aria-label={`Show ${p.name}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          index % count === i
                            ? 'w-5 bg-[#111315]'
                            : 'w-1.5 bg-[#D1D5DB] hover:bg-[#9CA3AF]'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={goPrevLeft}
                    aria-label="Previous jacket"
                    className="w-7 h-7 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#111315] hover:bg-[#111315] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNextRight}
                    aria-label="Next jacket"
                    className="w-7 h-7 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#111315] hover:bg-[#111315] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side: Compact Product Image */}
            <div className="col-span-5 sm:col-span-4 flex justify-end">
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                aria-label={`Inspect ${product.name}`}
                className="relative w-full max-w-[260px] h-[140px] sm:h-[185px] rounded-lg overflow-hidden bg-[#E5E7EB] border border-[#E5E7EB] cursor-pointer group"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                    product.imageFilterClass ?? ''
                  }`}
                />
                {product.onSale && (
                  <span className="absolute top-2 left-2 bg-[#EB4D4B] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
                    SALE
                  </span>
                )}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Mobile Swipe Hint & Dots */}
        <div className="mt-2.5 pt-2 border-t border-[#E5E7EB]/80 flex sm:hidden items-center justify-between text-[11px] text-[#6B7280]">
          <span>{lang === 'bn' ? 'আঙুল দিয়ে ডানে বা বামে সোয়াইপ করুন' : 'Swipe left or right'}</span>
          <div className="flex items-center gap-1">
            {products.slice(0, 6).map((p, i) => (
              <span
                key={p.id}
                className={`h-1.5 rounded-full transition-all ${
                  index % count === i ? 'w-4 bg-[#111315]' : 'w-1.5 bg-[#D1D5DB]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
