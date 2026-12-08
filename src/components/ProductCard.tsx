import { Heart, Star } from 'lucide-react';
import { useState } from 'react';
import { GarmentSize, Product } from '../types/store';
import { formatBDT } from '../utils/pricing';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAddSize: (product: Product, size: GarmentSize, colorName: string) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
  onQuickAddSize,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const activeSwatch = product.swatches[selectedColorIdx] ?? product.swatches[0];

  return (
    <article className="group flex flex-col">
      {/* Product Image Card */}
      <div className="relative aspect-[3/3.6] rounded-xl overflow-hidden bg-[#E5E7EB]">
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          aria-label={`View ${product.name}`}
          className="w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#111315]"
        >
          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                product.imageFilterClass ?? ''
              }`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#ECECE9] p-6 text-center">
              <span className="text-xs font-medium text-[#4B5563]">{product.name}</span>
            </div>
          )}
        </button>

        {/* Top-left red SALE badge */}
        {product.onSale && (
          <span className="absolute top-3 left-3 bg-[#EB4D4B] text-white text-[11px] font-semibold tracking-wide px-3 py-0.5 rounded-full pointer-events-none">
            SALE
          </span>
        )}

        {/* Top-right wishlist toggle */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            isWishlisted
              ? 'bg-[#EB4D4B] text-white opacity-100'
              : 'bg-white/90 text-[#374151] hover:text-[#EB4D4B] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Size Hover Strip (M / L / XL / XXL instant add-to-cart) */}
        <div
          className={`absolute inset-x-2.5 ${
            product.isHotSaleBanner ? 'bottom-8' : 'bottom-2.5'
          } bg-white/95 backdrop-blur-sm rounded-lg p-1.5 shadow-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 hidden sm:block`}
        >
          <p className="text-[10px] font-semibold text-[#6B7280] text-center mb-1">
            Quick Add Size
          </p>
          <div className="grid grid-cols-4 gap-1">
            {product.sizes.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() =>
                  onQuickAddSize(product, sz, activeSwatch?.name ?? product.colorway)
                }
                className="py-1 text-[11px] font-semibold text-[#111315] hover:bg-[#111315] hover:text-white rounded transition-colors cursor-pointer"
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Dark Ticker Strip */}
        {product.isHotSaleBanner && (
          <div className="absolute bottom-0 inset-x-0 bg-[#161616] text-white text-[9px] sm:text-[10px] font-semibold tracking-wider py-1.5 px-2 flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap overflow-hidden pointer-events-none">
            <span>HOT SALE {product.discountPercent}% OFF</span>
            <span aria-hidden="true" className="text-[#EB4D4B]">⚡</span>
            <span className="hidden sm:inline">HOT SALE {product.discountPercent}% OFF</span>
          </div>
        )}
      </div>

      {/* Unboxed Title, Swatches, Rating & Price Line */}
      <div className="pt-2.5 sm:pt-3 space-y-1.5">
        {/* Color Swatches + Rating Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label="Color options">
            {product.swatches.map((sw, idx) => (
              <button
                key={sw.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                title={sw.name}
                aria-label={`Select color ${sw.name}`}
                aria-pressed={selectedColorIdx === idx}
                className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                  selectedColorIdx === idx
                    ? 'ring-2 ring-offset-1 ring-[#111315] border-white scale-110'
                    : 'border-black/20 hover:scale-110'
                }`}
                style={{ backgroundColor: sw.hex }}
              />
            ))}
          </div>

          <div className="inline-flex items-center gap-1 text-[11px] text-[#4B5563] tabular-nums">
            <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
            <span className="font-semibold text-[#111315]">{product.rating.toFixed(1)}</span>
            <span className="text-[#9CA3AF]">({product.reviewCount})</span>
          </div>
        </div>

        <h3 className="text-[13px] sm:text-[15px] font-medium text-[#111315] leading-snug">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-left hover:underline underline-offset-2 cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm tabular-nums">
          <span className="font-semibold text-[14px] sm:text-[15px] text-[#111315]">
            {formatBDT(product.price)}
          </span>
          {product.onSale && (
            <>
              <span className="text-[#9CA3AF] line-through text-[12px] sm:text-[13px]">
                {formatBDT(product.originalPrice)}
              </span>
              <span className="bg-[#D9F99D] text-[#3F6212] text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full">
                -{product.discountPercent}%
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
