import { Mail, MapPin, Phone } from 'lucide-react';
import { StoreView } from '../types/store';

interface FooterProps {
  onNavigate: (view: StoreView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#141414] text-neutral-300 mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-white/10">
        <div className="md:col-span-5 space-y-3">
          <p className="font-display text-lg font-bold text-white tracking-wide">
            MUSTAKIM GLOBALS
          </p>
          <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
            Men&apos;s winter jackets, solid color thermal wear, and streetwear outerwear crafted in
            Dhaka with fast nationwide delivery.
          </p>
        </div>

        <div className="md:col-span-3 space-y-2 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
            Quick Links
          </p>
          <ul className="space-y-2">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="hover:text-white cursor-pointer"
              >
                Shop All Jackets
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('category')}
                className="hover:text-white cursor-pointer"
              >
                Categories
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('track')}
                className="hover:text-white cursor-pointer"
              >
                Track Order
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="hover:text-white cursor-pointer"
              >
                About Us
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-2.5 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
            Contact Store
          </p>
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-1" />
            <span>House-06, Block-C, Avenue 5, Mirpur-6, Dhaka 1216</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#EA580C] shrink-0" />
            <a href="tel:01626804220" className="font-mono hover:text-white">
              01626804220
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#EA580C] shrink-0" />
            <a
              href="mailto:mustakimglobalswholesale@gmail.com"
              className="hover:text-white break-all"
            >
              mustakimglobalswholesale@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5 text-xs text-neutral-400 flex flex-col sm:flex-row justify-between gap-2">
        <p>© {new Date().getFullYear()} Mustakim Globals. All rights reserved.</p>
        <p>Cash on Delivery · Nationwide Shipping</p>
      </div>
    </footer>
  );
}
