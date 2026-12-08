export type ClothingCategory = 'all' | 'winter-jacket' | 'solid-color' | 'multi-color';

export type GarmentSize = 'M' | 'L' | 'XL' | 'XXL';

export type StoreView = 'home' | 'category' | 'shop' | 'about' | 'contact' | 'track';

export type Language = 'en' | 'bn';

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
  verifiedSize?: GarmentSize;
}

export interface PromoCode {
  code: string;
  description: string;
  type: 'percent' | 'flat';
  value: number;
  minSubtotal: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: 'solid-color' | 'multi-color';
  categoryLabel: 'Solid Color Jacket' | 'Multi Color Jacket';
  colorway: string;
  swatches: ColorSwatch[];
  image: string;
  imageFilterClass?: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  onSale: boolean;
  isHotSaleBanner?: boolean;
  rating: number;
  reviewCount: number;
  sizes: GarmentSize[];
  fabric: string;
  fit: string;
  careInstructions: string[];
  description: string;
}

export interface CartItem {
  productId: string;
  size: GarmentSize;
  colorName?: string;
  quantity: number;
}

export type PaymentMethod = 'cod' | 'bkash' | 'nagad';

export type OrderStatus =
  | 'Order Confirmed'
  | 'Packing & QC'
  | 'Courier Dispatched'
  | 'Delivered';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  size: GarmentSize;
  colorName?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  district: string;
  address: string;
  paymentMethod: PaymentMethod;
  transactionId?: string;
  promoCode?: string;
  discountAmount?: number;
  status: OrderStatus;
  items: OrderItemSnapshot[];
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
}
