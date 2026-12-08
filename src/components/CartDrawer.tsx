import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Minus,
  Plus,
  Printer,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { DELIVERY_DISTRICTS, PROMO_CODES } from '../data/catalog';
import { TRANSLATIONS } from '../i18n/translations';
import {
  CartItem,
  GarmentSize,
  Language,
  Order,
  OrderItemSnapshot,
  PaymentMethod,
  Product,
} from '../types/store';
import { formatBDT } from '../utils/pricing';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: Product[];
  onUpdateQty: (productId: string, size: GarmentSize, colorName: string | undefined, qty: number) => void;
  onRemoveItem: (productId: string, size: GarmentSize, colorName: string | undefined) => void;
  onPlaceOrder: (order: Order) => void;
  onTrackOrder: (orderId: string) => void;
  lang: Language;
}

type DrawerStep = 'cart' | 'checkout' | 'receipt';

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  products,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onTrackOrder,
  lang,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState(DELIVERY_DISTRICTS[0].name);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [transactionId, setTransactionId] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!isOpen) return;
    if (cart.length === 0 && step === 'checkout') setStep('cart');
  }, [isOpen, cart.length, step]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const lineItems: { product: Product; item: CartItem; snapshot: OrderItemSnapshot }[] = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return {
        product,
        item,
        snapshot: {
          productId: product.id,
          name: product.name,
          size: item.size,
          colorName: item.colorName ?? product.colorway,
          quantity: item.quantity,
          unitPrice: product.price,
          lineTotal: product.price * item.quantity,
        },
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = lineItems.reduce((sum, li) => sum + li.snapshot.lineTotal, 0);
  const totalCount = lineItems.reduce((sum, li) => sum + li.snapshot.quantity, 0);

  const matchedPromo = appliedPromoCode
    ? PROMO_CODES.find((p) => p.code === appliedPromoCode)
    : undefined;
  const discountAmount =
    matchedPromo && subtotal >= matchedPromo.minSubtotal
      ? matchedPromo.type === 'percent'
        ? Math.round((subtotal * matchedPromo.value) / 100)
        : matchedPromo.value
      : 0;

  const selectedDistrict =
    DELIVERY_DISTRICTS.find((d) => d.name === district) ?? DELIVERY_DISTRICTS[0];
  const deliveryFee = lineItems.length > 0 ? selectedDistrict.fee : 0;
  const totalAmount = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    setPromoError('');
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    const found = PROMO_CODES.find((p) => p.code === code);
    if (!found) {
      setPromoError('Invalid code. Try WINTER10 or MG200.');
      return;
    }
    if (subtotal < found.minSubtotal) {
      setPromoError(`Minimum order ${formatBDT(found.minSubtotal)} required for ${found.code}.`);
      return;
    }
    setAppliedPromoCode(found.code);
    setPromoInput('');
  };

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Please enter your name, phone number, and delivery address.');
      return;
    }
    if ((paymentMethod === 'bkash' || paymentMethod === 'nagad') && transactionId.trim().length < 5) {
      setFormError(`Please enter your ${paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} Transaction ID (TrxID).`);
      return;
    }

    const newOrder: Order = {
      id: `MG-2026-${Math.floor(1050 + Math.random() * 8900)}`,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      district: selectedDistrict.name,
      address: address.trim(),
      paymentMethod,
      transactionId:
        paymentMethod === 'cod' ? undefined : transactionId.trim().toUpperCase(),
      promoCode: discountAmount > 0 && matchedPromo ? matchedPromo.code : undefined,
      discountAmount: discountAmount > 0 ? discountAmount : undefined,
      status: 'Order Confirmed',
      items: lineItems.map((li) => li.snapshot),
      subtotal,
      deliveryFee,
      totalAmount,
    };

    onPlaceOrder(newOrder);
    setConfirmedOrder(newOrder);
    setStep('receipt');
    setCustomerName('');
    setPhone('');
    setAddress('');
    setTransactionId('');
    setAppliedPromoCode(null);
  };

  const handleCopyOrderId = async (orderId: string) => {
    try {
      await navigator.clipboard.writeText(orderId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleDownloadInvoice = (order: Order) => {
    const lines = [
      'MUSTAKIM GLOBALS - ORDER INVOICE',
      'House-06, Block-C, Avenue 5, Mirpur-6, Dhaka 1216',
      'Phone: 01626804220',
      '----------------------------------------',
      `Order ID: ${order.id}`,
      `Date: ${new Date(order.createdAt).toLocaleString()}`,
      `Customer: ${order.customerName}`,
      `Phone: ${order.phone}`,
      `Address: ${order.address}, ${order.district}`,
      `Payment: ${order.paymentMethod.toUpperCase()}${order.transactionId ? ` (TrxID: ${order.transactionId})` : ''}`,
      '----------------------------------------',
      'ITEMS:',
      ...order.items.map(
        (i) =>
          `- ${i.name} [Size: ${i.size}${i.colorName ? `, ${i.colorName}` : ''}] x${i.quantity} = BDT ${i.lineTotal}`
      ),
      '----------------------------------------',
      `Subtotal: BDT ${order.subtotal}`,
      ...(order.discountAmount ? [`Promo (${order.promoCode}): -BDT ${order.discountAmount}`] : []),
      `Delivery: BDT ${order.deliveryFee}`,
      `TOTAL PAYABLE: BDT ${order.totalAmount}`,
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${order.id}-invoice.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClose = () => {
    if (step === 'receipt') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#E5E7EB] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart"
                className="p-1 text-[#4B5563] hover:text-[#111315] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-base font-bold text-[#111315]">
              {step === 'cart' && `${t.shoppingCart} (${totalCount})`}
              {step === 'checkout' && t.checkout}
              {step === 'receipt' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="p-1.5 rounded-full text-[#4B5563] hover:bg-[#F3F4F6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {step === 'cart' && (
            <>
              {lineItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-14">
                  <ShoppingBag className="w-10 h-10 text-[#9CA3AF] mb-3" />
                  <p className="text-sm font-semibold text-[#111315] mb-1">Your cart is empty</p>
                  <p className="text-xs text-[#6B7280] mb-4">
                    Choose any winter jacket from the shop to add it to your cart.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#111315] rounded-md cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {lineItems.map(({ product, item, snapshot }) => (
                    <div
                      key={`${item.productId}-${item.size}-${item.colorName ?? 'default'}`}
                      className="flex gap-3.5 pb-4 border-b border-[#E5E7EB]"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className={`w-16 h-20 object-cover rounded-lg bg-[#E5E7EB] shrink-0 ${
                          product.imageFilterClass ?? ''
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-medium text-[#111315] leading-snug truncate">
                            {product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.size, item.colorName)}
                            aria-label="Remove item"
                            className="text-[#9CA3AF] hover:text-[#EB4D4B] cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#6B7280] mt-0.5">
                          Size: {item.size} · {snapshot.colorName} · {formatBDT(product.price)}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="flex items-center border border-[#D1D5DB] rounded">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(
                                  item.productId,
                                  item.size,
                                  item.colorName,
                                  item.quantity - 1
                                )
                              }
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center hover:bg-[#F3F4F6] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(
                                  item.productId,
                                  item.size,
                                  item.colorName,
                                  item.quantity + 1
                                )
                              }
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center hover:bg-[#F3F4F6] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#111315] tabular-nums">
                            {formatBDT(snapshot.lineTotal)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Promo Code Form */}
                  <div className="pt-2">
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder={t.promoPlaceholder}
                          className="w-full pl-8 pr-3 py-2 text-xs border border-[#D1D5DB] rounded-md uppercase font-mono focus:outline-none focus:border-[#111315]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs font-semibold bg-[#F3F4F6] hover:bg-[#111315] hover:text-white text-[#111315] rounded-md transition-colors cursor-pointer"
                      >
                        {t.applyPromo}
                      </button>
                    </form>
                    {promoError && (
                      <p className="text-[11px] text-[#EB4D4B] mt-1.5">{promoError}</p>
                    )}
                    {appliedPromoCode && matchedPromo && (
                      <div className="mt-2 flex items-center justify-between text-xs bg-[#F0FDF4] border border-[#BBF7D0] text-[#15803D] px-3 py-1.5 rounded">
                        <span>
                          Applied <strong className="font-mono">{matchedPromo.code}</strong> —{' '}
                          {matchedPromo.description}
                        </span>
                        <button
                          type="button"
                          onClick={() => setAppliedPromoCode(null)}
                          className="underline ml-2 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="clothing-checkout-form" onSubmit={handleCheckout} className="space-y-4">
              {formError && (
                <div className="p-3 text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded">
                  {formError}
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-[#111315] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3 py-2 text-sm border border-[#D1D5DB] rounded-md focus:outline-none focus:border-[#111315]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111315] mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3 py-2 text-sm font-mono border border-[#D1D5DB] rounded-md focus:outline-none focus:border-[#111315]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111315] mb-1">
                  Delivery Area *
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#D1D5DB] rounded-md bg-white focus:outline-none focus:border-[#111315]"
                >
                  {DELIVERY_DISTRICTS.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name} — {formatBDT(d.fee)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111315] mb-1">
                  Full Address *
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Area, District"
                  className="w-full px-3 py-2 text-sm border border-[#D1D5DB] rounded-md focus:outline-none focus:border-[#111315]"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#111315] mb-2">Payment Method</p>
                <div className="space-y-2 text-xs">
                  <label className="flex items-center gap-2.5 p-2.5 border border-[#D1D5DB] rounded-md cursor-pointer">
                    <input
                      type="radio"
                      name="payMethod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="accent-[#111315]"
                    />
                    <span>{t.cashOnDelivery}</span>
                  </label>
                  <label className="flex items-center gap-2.5 p-2.5 border border-[#D1D5DB] rounded-md cursor-pointer">
                    <input
                      type="radio"
                      name="payMethod"
                      checked={paymentMethod === 'bkash'}
                      onChange={() => setPaymentMethod('bkash')}
                      className="accent-[#111315]"
                    />
                    <span>bKash (Send Money / Payment)</span>
                  </label>
                  <label className="flex items-center gap-2.5 p-2.5 border border-[#D1D5DB] rounded-md cursor-pointer">
                    <input
                      type="radio"
                      name="payMethod"
                      checked={paymentMethod === 'nagad'}
                      onChange={() => setPaymentMethod('nagad')}
                      className="accent-[#111315]"
                    />
                    <span>Nagad (Send Money)</span>
                  </label>
                </div>

                {/* bKash / Nagad TrxID Verification Box */}
                {(paymentMethod === 'bkash' || paymentMethod === 'nagad') && (
                  <div className="mt-3 p-3.5 bg-[#F6F4EB] border border-[#E5E7EB] rounded-lg space-y-2.5 text-xs">
                    <p className="text-[#111315] leading-relaxed">
                      Send{' '}
                      <strong className="font-mono tabular-nums">{formatBDT(totalAmount)}</strong>{' '}
                      to our {paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} number:{' '}
                      <strong className="font-mono">01626804220</strong>
                    </p>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#111315] mb-1">
                        Enter Transaction ID (TrxID) *
                      </label>
                      <input
                        type="text"
                        required
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value)}
                        placeholder="e.g. BKA98421077"
                        className="w-full px-3 py-2 text-xs font-mono uppercase bg-white border border-[#D1D5DB] rounded focus:outline-none focus:border-[#111315]"
                      />
                    </div>
                  </div>
                )}
              </div>
            </form>
          )}

          {step === 'receipt' && confirmedOrder && (
            <div className="space-y-4">
              <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg space-y-2">
                <div className="flex items-center gap-2 text-[#15803D] font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Thank you! Order Confirmed</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-[#166534]">
                    Order ID: <span className="font-mono font-bold">{confirmedOrder.id}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopyOrderId(confirmedOrder.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-white border border-[#BBF7D0] text-[#15803D] rounded cursor-pointer"
                  >
                    {copiedId ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId ? 'Copied!' : 'Copy ID'}</span>
                  </button>
                </div>
              </div>

              <div className="border border-[#E5E7EB] rounded-lg p-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Customer</span>
                  <span className="font-semibold text-[#111315]">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Phone</span>
                  <span className="font-mono">{confirmedOrder.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">Payment</span>
                  <span className="uppercase font-mono">
                    {confirmedOrder.paymentMethod}
                    {confirmedOrder.transactionId ? ` · ${confirmedOrder.transactionId}` : ''}
                  </span>
                </div>
                {confirmedOrder.discountAmount ? (
                  <div className="flex justify-between text-[#15803D]">
                    <span>Promo ({confirmedOrder.promoCode})</span>
                    <span className="tabular-nums">-{formatBDT(confirmedOrder.discountAmount)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between pt-2 border-t border-[#E5E7EB] font-bold text-sm">
                  <span>Total</span>
                  <span className="tabular-nums">{formatBDT(confirmedOrder.totalAmount)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDownloadInvoice(confirmedOrder)}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold border border-[#D1D5DB] text-[#111315] hover:bg-[#F3F4F6] rounded-md cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Save Invoice</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold border border-[#D1D5DB] text-[#111315] hover:bg-[#F3F4F6] rounded-md cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Receipt</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const id = confirmedOrder.id;
                  handleClose();
                  onTrackOrder(id);
                }}
                className="w-full py-3 text-xs font-semibold text-white bg-[#111315] rounded-md cursor-pointer"
              >
                Track Order {confirmedOrder.id}
              </button>
            </div>
          )}
        </div>

        {step !== 'receipt' && lineItems.length > 0 && (
          <div className="p-5 border-t border-[#E5E7EB] bg-[#FAFAFA] space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#4B5563]">
                <span>{t.subtotal}</span>
                <span className="tabular-nums">{formatBDT(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#15803D] font-medium">
                  <span>
                    {t.discount} ({matchedPromo?.code})
                  </span>
                  <span className="tabular-nums">-{formatBDT(discountAmount)}</span>
                </div>
              )}
              {step === 'checkout' && (
                <div className="flex justify-between text-[#4B5563]">
                  <span>
                    {t.delivery} ({selectedDistrict.name})
                  </span>
                  <span className="tabular-nums">{formatBDT(deliveryFee)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-[#111315] pt-2 border-t border-[#E5E7EB]">
                <span>{step === 'checkout' ? t.total : t.subtotal}</span>
                <span className="tabular-nums">
                  {formatBDT(step === 'checkout' ? totalAmount : Math.max(0, subtotal - discountAmount))}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 text-sm font-semibold text-white bg-[#111315] hover:bg-[#EB4D4B] rounded-md transition-colors cursor-pointer"
              >
                {t.proceedCheckout}
              </button>
            ) : (
              <button
                type="submit"
                form="clothing-checkout-form"
                className="w-full py-3 text-sm font-semibold text-white bg-[#111315] hover:bg-[#EB4D4B] rounded-md transition-colors cursor-pointer"
              >
                {t.placeOrder} · {formatBDT(totalAmount)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
