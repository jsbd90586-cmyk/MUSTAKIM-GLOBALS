import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { HERO_SLIDES, LOOKBOOK_ITEMS } from '../data/catalog';
import { TRANSLATIONS } from '../i18n/translations';
import {
  ClothingCategory,
  GarmentSize,
  Language,
  Order,
  OrderStatus,
  Product,
  ProductReview,
} from '../types/store';
import { formatBDT } from '../utils/pricing';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  featuredProducts: Product[];
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (p: Product) => void;
  onQuickAddSize: (p: Product, size: GarmentSize, colorName: string) => void;
  onGoToShop: (category?: ClothingCategory) => void;
  reviews: ProductReview[];
  lang: Language;
}

export function HomeView({
  featuredProducts,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAddSize,
  onGoToShop,
  reviews,
  lang,
}: HomeViewProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-14">
      {/* Interactive Hero Carousel */}
      <div className="relative bg-[#F6F4EB] rounded-2xl overflow-hidden p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
              {currentSlide.kicker}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111315] leading-tight text-balance">
              {currentSlide.title}
            </h1>
            <p className="text-sm sm:text-base text-[#4B5563] max-w-md leading-relaxed">
              {currentSlide.subtitle}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onGoToShop(currentSlide.targetCategory)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#111315] hover:bg-[#EB4D4B] rounded-md transition-colors cursor-pointer"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onGoToShop('all')}
                className="px-5 py-3 text-sm font-semibold text-[#111315] bg-white border border-[#D1D5DB] hover:border-[#111315] rounded-md transition-colors cursor-pointer"
              >
                Use Code: WINTER10
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[16/10] rounded-xl overflow-hidden bg-[#111315]">
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx ? 'w-7 bg-[#111315]' : 'w-2 bg-[#D1D5DB] hover:bg-[#9CA3AF]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              aria-label="Previous slide"
              className="w-9 h-9 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#111315] hover:bg-[#111315] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
              className="w-9 h-9 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#111315] hover:bg-[#111315] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 3-Column Trust Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-5 border border-[#E5E7EB] rounded-xl flex items-start gap-3.5 bg-white">
          <Truck className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[#111315]">{t.trustCodTitle}</h2>
            <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">{t.trustCodDesc}</p>
          </div>
        </div>
        <div className="p-5 border border-[#E5E7EB] rounded-xl flex items-start gap-3.5 bg-white">
          <RefreshCw className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[#111315]">{t.trustExchangeTitle}</h2>
            <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">{t.trustExchangeDesc}</p>
          </div>
        </div>
        <div className="p-5 border border-[#E5E7EB] rounded-xl flex items-start gap-3.5 bg-white">
          <ShieldCheck className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[#111315]">{t.trustQualityTitle}</h2>
            <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">{t.trustQualityDesc}</p>
          </div>
        </div>
      </div>

      {/* New Winter Arrivals (2-column grid) */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-[#111315]">New Winter Arrivals</h2>
          <button
            type="button"
            onClick={() => onGoToShop('all')}
            className="text-sm font-semibold text-[#111315] hover:underline underline-offset-4 cursor-pointer"
          >
            View All Shop
          </button>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-7 sm:gap-y-9">
          {featuredProducts.slice(0, 6).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
              onQuickAddSize={onQuickAddSize}
            />
          ))}
        </div>
      </div>

      {/* Winter Lookbook Gallery */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#111315]">Winter Lookbook</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Tap any jacket style to view sizing and details
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {LOOKBOOK_ITEMS.map((look) => {
            const matchedProduct = featuredProducts.find((p) => p.id === look.productId);
            return (
              <button
                key={look.id}
                type="button"
                onClick={() => matchedProduct && onSelectProduct(matchedProduct)}
                className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-[#E5E7EB] text-left cursor-pointer"
              >
                <img
                  src={look.image}
                  alt={look.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3 inset-x-3 text-white">
                  <p className="text-xs text-neutral-200">{look.tag}</p>
                  <p className="text-sm font-semibold leading-snug">{look.title}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Verified Customer Reviews */}
      {reviews.length > 0 && (
        <div className="bg-[#F6F4EB] rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#111315] mb-5">
            Verified Customer Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {reviews.slice(0, 3).map((rev) => (
              <div key={rev.id} className="bg-white p-4 rounded-xl border border-[#E5E7EB] space-y-2">
                <div className="flex items-center gap-1">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>
                <p className="text-xs text-[#374151] leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
                <p className="text-[11px] font-semibold text-[#111315]">{rev.reviewerName}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface CategoryViewProps {
  totalCount: number;
  solidCount: number;
  multiCount: number;
  onSelectCategory: (cat: ClothingCategory) => void;
}

export function CategoryView({
  totalCount,
  solidCount,
  multiCount,
  onSelectCategory,
}: CategoryViewProps) {
  const categories: {
    id: ClothingCategory;
    title: string;
    count: number;
    desc: string;
    image: string;
  }[] = [
    {
      id: 'winter-jacket',
      title: 'Winter Jacket',
      count: totalCount,
      desc: 'Complete winter outerwear collection including padded, bomber, and softshell styles.',
      image: '/src/assets/images/jacket_classic_thermal_teal_1796713008580.jpg',
    },
    {
      id: 'solid-color',
      title: 'Solid Color Jacket',
      count: solidCount,
      desc: 'Clean single-tone utility, bomber, and thermal jackets in classic winter shades.',
      image: '/src/assets/images/jacket_urban_utility_black_1796713007597.jpg',
    },
    {
      id: 'multi-color',
      title: 'Multi Color Jacket',
      count: multiCount,
      desc: 'Color-blocked motorsport and streetwear winter jackets with bold dual-tone panels.',
      image: '/src/assets/images/jacket_multicolor_colorblock_1796713010371.jpg',
    },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelectCategory(c.id)}
            className="group text-left bg-white border border-[#E5E7EB] rounded-xl overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="aspect-[4/3] bg-[#E5E7EB] overflow-hidden">
              <img
                src={c.image}
                alt={c.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-1.5">
                <h2 className="font-display text-lg font-bold text-[#111315]">{c.title}</h2>
                <span className="text-xs font-medium text-[#6B7280] tabular-nums">
                  {c.count} items
                </span>
              </div>
              <p className="text-sm text-[#4B5563] leading-relaxed">{c.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function AboutView() {
  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-14 space-y-8">
      <div className="space-y-4">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111315]">
          About Mustakim Globals Clothing
        </h2>
        <p className="text-base text-[#4B5563] leading-relaxed">
          Based in Mirpur-6, Dhaka, Mustakim Globals designs and crafts high-quality men&apos;s
          winter jackets and casual outerwear tailored for Bangladesh&apos;s climate. Every garment
          is cut, stitched, and quality-checked in-house using durable wind-resistant shells, smooth
          zippers, and warm thermal linings.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
        <div className="p-5 bg-[#F6F4EB] rounded-xl">
          <p className="font-display text-lg font-bold text-[#111315] mb-1">Quality Stitching</p>
          <p className="text-xs text-[#4B5563] leading-relaxed">
            Reinforced seams, heavy-duty front zippers, and soft micro-fleece interior comfort.
          </p>
        </div>
        <div className="p-5 bg-[#F6F4EB] rounded-xl">
          <p className="font-display text-lg font-bold text-[#111315] mb-1">Fair Pricing</p>
          <p className="text-xs text-[#4B5563] leading-relaxed">
            Direct from our Dhaka clothing house without middleman markups.
          </p>
        </div>
        <div className="p-5 bg-[#F6F4EB] rounded-xl">
          <p className="font-display text-lg font-bold text-[#111315] mb-1">Fast Delivery</p>
          <p className="text-xs text-[#4B5563] leading-relaxed">
            24–72 hour Cash on Delivery across Dhaka and all 64 districts of Bangladesh.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ContactView() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
      <div className="md:col-span-5 space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#111315]">Visit or Message Us</h2>
        <p className="text-sm text-[#4B5563] leading-relaxed">
          Have a question about jacket sizing, fabric, or delivery? Reach out to our Dhaka store
          team directly.
        </p>
        <div className="space-y-3 text-sm text-[#374151]">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-1" />
            <span>House-06, Block-C, Avenue 5, Mirpur-6, Dhaka 1216, Bangladesh</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-[#EA580C] shrink-0" />
            <a href="tel:01626804220" className="font-mono hover:underline">
              01626804220
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-[#EA580C] shrink-0" />
            <a
              href="mailto:mustakimglobalswholesale@gmail.com"
              className="hover:underline break-all"
            >
              mustakimglobalswholesale@gmail.com
            </a>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="md:col-span-7 bg-[#FAFAFA] border border-[#E5E7EB] rounded-xl p-6 space-y-4"
      >
        {sent && (
          <div className="p-3 bg-[#F0FDF4] border border-[#BBF7D0] text-xs text-[#166534] rounded">
            Message sent! Our customer support team will call or message you shortly.
          </div>
        )}
        <div>
          <label className="block text-xs font-semibold text-[#111315] mb-1">Your Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded-md focus:outline-none focus:border-[#111315]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#111315] mb-1">Phone Number *</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01XXXXXXXXX"
            className="w-full px-3 py-2 text-sm font-mono bg-white border border-[#D1D5DB] rounded-md focus:outline-none focus:border-[#111315]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#111315] mb-1">Message *</label>
          <textarea
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded-md focus:outline-none focus:border-[#111315]"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 text-sm font-semibold text-white bg-[#111315] hover:bg-[#EB4D4B] rounded-md transition-colors cursor-pointer"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

interface TrackOrderViewProps {
  orders: Order[];
  initialOrderId: string;
}

const STAGES: OrderStatus[] = [
  'Order Confirmed',
  'Packing & QC',
  'Courier Dispatched',
  'Delivered',
];

export function TrackOrderView({ orders, initialOrderId }: TrackOrderViewProps) {
  const [query, setQuery] = useState(initialOrderId || orders[0]?.id || '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const numericQuery = query.trim().replace(/\D/g, '');

  const matchedOrders = orders.filter(
    (o) =>
      (normalizedQuery && o.id.toLowerCase() === normalizedQuery) ||
      (numericQuery.length >= 6 && o.phone.replace(/\D/g, '').includes(numericQuery))
  );

  const handleCopy = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard error
    }
  };

  const handleDownloadInvoice = (order: Order) => {
    const lines = [
      'MUSTAKIM GLOBALS - ORDER INVOICE',
      `Order ID: ${order.id}`,
      `Customer: ${order.customerName} (${order.phone})`,
      `Address: ${order.address}, ${order.district}`,
      `Payment: ${order.paymentMethod.toUpperCase()}${order.transactionId ? ` (TrxID: ${order.transactionId})` : ''}`,
      ...order.items.map(
        (i) => `- ${i.name} [${i.size}] x${i.quantity} = BDT ${i.lineTotal}`
      ),
      `Total: BDT ${order.totalAmount}`,
    ].join('\n');
    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${order.id}-invoice.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[940px] mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Order ID (MG-2026-1042) or Phone Number"
            className="w-full pl-10 pr-4 py-2.5 text-sm font-mono border border-[#D1D5DB] rounded-md focus:outline-none focus:border-[#111315]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#6B7280]">Recent Orders:</span>
          {orders.slice(0, 4).map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setQuery(o.id)}
              className={`px-2.5 py-1 rounded font-mono border cursor-pointer ${
                matchedOrders.some((m) => m.id === o.id)
                  ? 'bg-[#111315] text-white border-[#111315]'
                  : 'bg-white text-[#111315] border-[#D1D5DB]'
              }`}
            >
              {o.id}
            </button>
          ))}
        </div>
      </div>

      {matchedOrders.length > 0 ? (
        <div className="space-y-6">
          {matchedOrders.map((matched) => {
            const stageIdx = STAGES.indexOf(matched.status);
            return (
              <div
                key={matched.id}
                className="border border-[#E5E7EB] rounded-xl p-6 space-y-5 bg-[#FAFAFA]"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#6B7280]">
                      {matched.customerName} · {matched.phone} · {matched.district}
                    </p>
                    <div className="flex items-center gap-2.5 mt-1">
                      <h2 className="font-display text-xl font-bold font-mono text-[#111315]">
                        {matched.id}
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleCopy(matched.id)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium bg-white border border-[#D1D5DB] rounded hover:border-[#111315] cursor-pointer"
                      >
                        {copiedId === matched.id ? (
                          <Check className="w-3 h-3 text-[#15803D]" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{copiedId === matched.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-xs text-[#6B7280] uppercase font-mono">
                        {matched.paymentMethod}
                        {matched.transactionId ? ` · ${matched.transactionId}` : ''}
                      </p>
                      <p className="text-sm font-bold text-[#111315] tabular-nums">
                        {formatBDT(matched.totalAmount)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDownloadInvoice(matched)}
                      aria-label="Download invoice"
                      className="p-2 bg-white border border-[#D1D5DB] rounded-md hover:border-[#111315] cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {STAGES.map((stage, i) => (
                    <div
                      key={stage}
                      className={`p-3 rounded-lg border text-xs ${
                        i <= stageIdx
                          ? 'bg-white border-[#111315] font-semibold text-[#111315]'
                          : 'bg-[#F3F4F6] border-[#E5E7EB] text-[#9CA3AF]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono">0{i + 1}</span>
                        {i <= stageIdx && <CheckCircle2 className="w-4 h-4 text-[#15803D]" />}
                      </div>
                      <p>{stage}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white border border-[#E5E7EB] rounded-lg divide-y divide-[#E5E7EB] text-xs">
                  {matched.items.map((item, idx) => (
                    <div
                      key={`${item.productId}-${idx}`}
                      className="px-4 py-2.5 flex items-center justify-between gap-4"
                    >
                      <span className="text-[#111315]">
                        {item.name}{' '}
                        <span className="text-[#6B7280]">
                          (Size {item.size}
                          {item.colorName ? `, ${item.colorName}` : ''}) × {item.quantity}
                        </span>
                      </span>
                      <span className="font-semibold tabular-nums">
                        {formatBDT(item.lineTotal)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="border border-[#E5E7EB] rounded-xl p-8 text-center text-sm text-[#6B7280]">
          No order found matching &ldquo;{query}&rdquo;. Try an Order ID like{' '}
          <span className="font-mono text-[#111315]">MG-2026-1042</span> or phone{' '}
          <span className="font-mono text-[#111315]">01711482910</span>.
        </div>
      )}
    </div>
  );
}
