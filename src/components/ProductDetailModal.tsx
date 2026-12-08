import { Check, Heart, Minus, Plus, Ruler, ShoppingBag, Star, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { SIZE_CHART_DATA } from '../data/catalog';
import { GarmentSize, Product, ProductReview } from '../types/store';
import { formatBDT } from '../utils/pricing';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onClose: () => void;
  onAddToCart: (productId: string, size: GarmentSize, colorName: string, quantity: number) => void;
  reviews: ProductReview[];
  onAddReview: (review: ProductReview) => void;
}

type ModalTab = 'details' | 'size-chart' | 'reviews';

export function ProductDetailModal({
  product,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onAddToCart,
  reviews,
  onAddReview,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('L');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<ModalTab>('details');
  const [unit, setUnit] = useState<'in' | 'cm'>('in');

  // Review form state
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setSelectedSize('L');
    setSelectedColorIdx(0);
    setQuantity(1);
    setActiveTab('details');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = product.swatches[selectedColorIdx] ?? product.swatches[0];
  const productReviews = reviews.filter((r) => r.productId === product.id);

  const formatMeasurement = (inches: number) => {
    if (unit === 'in') return `${inches}"`;
    return `${(inches * 2.54).toFixed(1)} cm`;
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) return;
    onAddReview({
      id: `rev-${Date.now()}`,
      productId: product.id,
      reviewerName: reviewerName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toISOString().slice(0, 10),
      verifiedSize: selectedSize,
    });
    setReviewerName('');
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-4xl rounded-xl border border-[#E5E7EB] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-[#E5E7EB]">
          <span className="text-xs font-medium text-[#6B7280]">
            {product.categoryLabel} <span aria-hidden="true">·</span> {product.sku}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product view"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#4B5563] hover:bg-[#F3F4F6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Image */}
          <div className="md:col-span-5 bg-[#F3F4F6] relative aspect-[3/3.6] md:aspect-auto">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${product.imageFilterClass ?? ''}`}
            />
            {product.onSale && (
              <span className="absolute top-3 left-3 bg-[#EB4D4B] text-white text-[11px] font-semibold px-3 py-0.5 rounded-full">
                SALE
              </span>
            )}
          </div>

          {/* Right Purchase & Tabs */}
          <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#4B5563] mb-1.5">
                <span className="inline-flex items-center gap-1 font-semibold text-[#111315]">
                  <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                  {product.rating.toFixed(1)}
                </span>
                <span>({product.reviewCount + productReviews.length} reviews)</span>
              </div>

              <h2
                id="product-modal-title"
                className="font-display text-xl sm:text-2xl font-bold text-[#111315] mb-2"
              >
                {product.name}
              </h2>

              <div className="flex items-center gap-2.5 mb-4 tabular-nums">
                <span className="text-xl font-bold text-[#111315]">
                  {formatBDT(product.price)}
                </span>
                {product.onSale && (
                  <>
                    <span className="text-sm text-[#9CA3AF] line-through">
                      {formatBDT(product.originalPrice)}
                    </span>
                    <span className="bg-[#D9F99D] text-[#3F6212] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                      -{product.discountPercent}%
                    </span>
                  </>
                )}
              </div>

              {/* Color Swatch Selector */}
              <div className="mb-4">
                <p className="text-xs font-semibold text-[#111315] mb-2">
                  Color: <span className="font-normal text-[#6B7280]">{activeColor?.name}</span>
                </p>
                <div className="flex items-center gap-2.5">
                  {product.swatches.map((sw, idx) => (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      aria-label={`Color ${sw.name}`}
                      className={`w-7 h-7 rounded-full border cursor-pointer transition-transform ${
                        selectedColorIdx === idx
                          ? 'ring-2 ring-offset-2 ring-[#111315] border-white scale-105'
                          : 'border-black/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-[#111315]">
                    Select Size: <span className="font-normal text-[#6B7280]">{selectedSize}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('size-chart')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#111315] hover:underline cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Size Guide</span>
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`w-12 h-10 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-[#111315] text-white border-[#111315]'
                          : 'bg-white text-[#111315] border-[#D1D5DB] hover:border-[#111315]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tabs: Details & Care | Size Chart | Reviews */}
              <div className="border-t border-[#E5E7EB] pt-4">
                <div className="flex items-center gap-4 border-b border-[#E5E7EB] mb-3 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTab('details')}
                    className={`pb-2 border-b-2 transition-colors cursor-pointer ${
                      activeTab === 'details'
                        ? 'border-[#111315] text-[#111315]'
                        : 'border-transparent text-[#6B7280] hover:text-[#111315]'
                    }`}
                  >
                    Details &amp; Care
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('size-chart')}
                    className={`pb-2 border-b-2 transition-colors cursor-pointer ${
                      activeTab === 'size-chart'
                        ? 'border-[#111315] text-[#111315]'
                        : 'border-transparent text-[#6B7280] hover:text-[#111315]'
                    }`}
                  >
                    Size Chart
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-2 border-b-2 transition-colors cursor-pointer ${
                      activeTab === 'reviews'
                        ? 'border-[#111315] text-[#111315]'
                        : 'border-transparent text-[#6B7280] hover:text-[#111315]'
                    }`}
                  >
                    Reviews ({productReviews.length})
                  </button>
                </div>

                {activeTab === 'details' && (
                  <div className="space-y-3 text-xs text-[#4B5563]">
                    <p className="leading-relaxed">{product.description}</p>
                    <div className="space-y-1 pt-1">
                      <p className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#111315]" />
                        <span>Fabric: {product.fabric} · Fit: {product.fit}</span>
                      </p>
                      {product.careInstructions.map((care) => (
                        <p key={care} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#111315]" />
                          <span>{care}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'size-chart' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#6B7280]">Garment Measurements</span>
                      <div className="inline-flex rounded border border-[#D1D5DB] overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setUnit('in')}
                          className={`px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                            unit === 'in' ? 'bg-[#111315] text-white' : 'bg-white text-[#374151]'
                          }`}
                        >
                          Inches
                        </button>
                        <button
                          type="button"
                          onClick={() => setUnit('cm')}
                          className={`px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                            unit === 'cm' ? 'bg-[#111315] text-white' : 'bg-white text-[#374151]'
                          }`}
                        >
                          CM
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-auto border border-[#E5E7EB] rounded-lg">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-[#F9FAFB] text-[#4B5563] border-b border-[#E5E7EB]">
                          <tr>
                            <th className="py-2 px-3 font-semibold">Size</th>
                            <th className="py-2 px-3 font-semibold">Chest</th>
                            <th className="py-2 px-3 font-semibold">Length</th>
                            <th className="py-2 px-3 font-semibold">Sleeve</th>
                            <th className="py-2 px-3 font-semibold">Shoulder</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E7EB] tabular-nums">
                          {(['M', 'L', 'XL', 'XXL'] as const).map((sz) => {
                            const m = SIZE_CHART_DATA[sz];
                            return (
                              <tr
                                key={sz}
                                className={selectedSize === sz ? 'bg-[#F6F4EB] font-semibold' : ''}
                              >
                                <td className="py-2 px-3 font-semibold">{sz}</td>
                                <td className="py-2 px-3">{formatMeasurement(m.chestIn)}</td>
                                <td className="py-2 px-3">{formatMeasurement(m.lengthIn)}</td>
                                <td className="py-2 px-3">{formatMeasurement(m.sleeveIn)}</td>
                                <td className="py-2 px-3">{formatMeasurement(m.shoulderIn)}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
                    {productReviews.length > 0 ? (
                      productReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="p-3 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-[#111315]">{rev.reviewerName}</span>
                            <span className="text-[#6B7280] font-mono">{rev.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: rev.rating }).map((_, idx) => (
                              <Star
                                key={idx}
                                className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]"
                              />
                            ))}
                            {rev.verifiedSize && (
                              <span className="text-[11px] text-[#6B7280] ml-1.5">
                                Size {rev.verifiedSize}
                              </span>
                            )}
                          </div>
                          <p className="text-[#4B5563]">{rev.comment}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-[#6B7280]">
                        No written reviews for this style yet. Be the first to share feedback.
                      </p>
                    )}

                    <form
                      onSubmit={handleReviewSubmit}
                      className="pt-2 border-t border-[#E5E7EB] space-y-2"
                    >
                      <p className="text-xs font-semibold text-[#111315]">Write a Review</p>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          value={reviewerName}
                          onChange={(e) => setReviewerName(e.target.value)}
                          placeholder="Your name & city"
                          className="px-2.5 py-1.5 text-xs border border-[#D1D5DB] rounded"
                        />
                        <select
                          value={reviewRating}
                          onChange={(e) => setReviewRating(Number(e.target.value))}
                          aria-label="Rating"
                          className="px-2.5 py-1.5 text-xs border border-[#D1D5DB] rounded bg-white"
                        >
                          <option value={5}>5 Stars</option>
                          <option value={4}>4 Stars</option>
                          <option value={3}>3 Stars</option>
                        </select>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          required
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder="Share fit or fabric experience..."
                          className="flex-1 px-2.5 py-1.5 text-xs border border-[#D1D5DB] rounded"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-[#111315] rounded cursor-pointer"
                        >
                          Post
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center gap-3">
              <div className="flex items-center border border-[#D1D5DB] rounded-md">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-11 flex items-center justify-center hover:bg-[#F3F4F6] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-11 flex items-center justify-center hover:bg-[#F3F4F6] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(
                    product.id,
                    selectedSize,
                    activeColor?.name ?? product.colorway,
                    quantity
                  );
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-white bg-[#111315] hover:bg-[#EB4D4B] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart · {formatBDT(product.price * quantity)}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`w-11 h-11 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'border-[#EB4D4B] bg-[#FEF2F2] text-[#EB4D4B]'
                    : 'border-[#D1D5DB] text-[#374151] hover:border-[#111315]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
