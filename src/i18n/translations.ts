import { Language, StoreView } from '../types/store';

export const TRANSLATIONS: Record<
  Language,
  {
    nav: Record<StoreView, string>;
    trackOrder: string;
    searchPlaceholder: string;
    productsCategory: string;
    winterJacket: string;
    solidColorJacket: string;
    multiColorJacket: string;
    showSaleOnly: string;
    productsFound: string;
    sorting: string;
    sortLowHigh: string;
    sortHighLow: string;
    sortDiscount: string;
    recentlyViewed: string;
    quickSizeTitle: string;
    addToCart: string;
    shoppingCart: string;
    checkout: string;
    subtotal: string;
    discount: string;
    delivery: string;
    total: string;
    applyPromo: string;
    promoPlaceholder: string;
    proceedCheckout: string;
    placeOrder: string;
    cashOnDelivery: string;
    trustCodTitle: string;
    trustCodDesc: string;
    trustExchangeTitle: string;
    trustExchangeDesc: string;
    trustQualityTitle: string;
    trustQualityDesc: string;
  }
> = {
  en: {
    nav: {
      home: 'HOME',
      category: 'CATEGORY',
      shop: 'SHOP',
      about: 'ABOUT',
      contact: 'CONTACT',
      track: 'TRACK ORDER',
    },
    trackOrder: 'Track Order',
    searchPlaceholder: 'Search winter jackets by style or color...',
    productsCategory: 'Products Category',
    winterJacket: 'Winter Jacket',
    solidColorJacket: 'Solid Color Jacket',
    multiColorJacket: 'Multi Color Jacket',
    showSaleOnly: 'Show only products on sale',
    productsFound: 'Products Found',
    sorting: 'Sorting',
    sortLowHigh: 'Price: Low to High',
    sortHighLow: 'Price: High to Low',
    sortDiscount: 'Highest Discount',
    recentlyViewed: 'Recently Viewed Jackets',
    quickSizeTitle: 'Quick Add',
    addToCart: 'Add to Cart',
    shoppingCart: 'Shopping Cart',
    checkout: 'Delivery & Checkout',
    subtotal: 'Subtotal',
    discount: 'Promo Discount',
    delivery: 'Delivery',
    total: 'Total',
    applyPromo: 'Apply',
    promoPlaceholder: 'Promo code (WINTER10)',
    proceedCheckout: 'Proceed to Checkout',
    placeOrder: 'Place Order',
    cashOnDelivery: 'Cash on Delivery',
    trustCodTitle: 'Cash on Delivery',
    trustCodDesc: 'Pay after receiving your jacket anywhere in Bangladesh.',
    trustExchangeTitle: '7-Day Size Exchange',
    trustExchangeDesc: 'Quick and hassle-free exchange between M, L, XL & XXL.',
    trustQualityTitle: 'Mirpur-6 Direct QC',
    trustQualityDesc: 'Every zipper, fleece lining, and stitch inspected in-house.',
  },
  bn: {
    nav: {
      home: 'হোম',
      category: 'ক্যাটাগরি',
      shop: 'শপ',
      about: 'আমাদের সম্পর্কে',
      contact: 'যোগাযোগ',
      track: 'অর্ডার ট্র্যাক',
    },
    trackOrder: 'অর্ডার ট্র্যাক',
    searchPlaceholder: 'জ্যাকেটের নাম বা রঙ লিখে খুঁজুন...',
    productsCategory: 'প্রোডাক্ট ক্যাটাগরি',
    winterJacket: 'উইন্টার জ্যাকেট',
    solidColorJacket: 'সলিড কালার জ্যাকেট',
    multiColorJacket: 'মাল্টি কালার জ্যাকেট',
    showSaleOnly: 'শুধুমাত্র ডিসকাউন্ট প্রোডাক্ট দেখুন',
    productsFound: 'টি প্রোডাক্ট পাওয়া গেছে',
    sorting: 'সাজান',
    sortLowHigh: 'দাম: কম থেকে বেশি',
    sortHighLow: 'দাম: বেশি থেকে কম',
    sortDiscount: 'সর্বোচ্চ ডিসকাউন্ট',
    recentlyViewed: 'সম্প্রতি দেখা জ্যাকেট',
    quickSizeTitle: 'কুইক অ্যাড',
    addToCart: 'কার্টে যোগ করুন',
    shoppingCart: 'শপিং কার্ট',
    checkout: 'ডেলিভারি ও চেকআউট',
    subtotal: 'সাবটোটাল',
    discount: 'প্রোমো ডিসকাউন্ট',
    delivery: 'ডেলিভারি চার্জ',
    total: 'সর্বমোট',
    applyPromo: 'এপ্লাই',
    promoPlaceholder: 'প্রোমো কোড (WINTER10)',
    proceedCheckout: 'চেকআউট করুন',
    placeOrder: 'অর্ডার কনফার্ম করুন',
    cashOnDelivery: 'ক্যাশ অন ডেলিভারি',
    trustCodTitle: 'সারা দেশে ক্যাশ অন ডেলিভারি',
    trustCodDesc: 'পণ্য হাতে পেয়ে দেখে টাকা পরিশোধ করার সুবিধা।',
    trustExchangeTitle: '৭ দিনের সাইজ এক্সচেঞ্জ',
    trustExchangeDesc: 'M, L, XL, XXL সাইজে সহজ ও দ্রুত এক্সচেঞ্জ সুবিধা।',
    trustQualityTitle: 'মিরপুর-৬ সরাসরি কোয়ালিটি চেক',
    trustQualityDesc: 'প্রতিটি জ্যাকেটের জিপার, ফ্লিস ও সেলাই নিজস্ব টিমে পরীক্ষিত।',
  },
};
