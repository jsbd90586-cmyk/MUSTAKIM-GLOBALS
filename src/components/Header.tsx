import { Heart, Menu, Phone, Search, ShoppingBag, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { Language, StoreView } from '../types/store';

interface HeaderProps {
  activeView: StoreView;
  onNavigate: (view: StoreView) => void;
  wishlistCount: number;
  cartCount: number;
  onOpenCart: () => void;
  onToggleWishlistFilter: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Header({
  activeView,
  onNavigate,
  wishlistCount,
  cartCount,
  onOpenCart,
  onToggleWishlistFilter,
  searchQuery,
  onSearchChange,
  lang,
  onChangeLang,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  const navLinks: { label: string; view: StoreView }[] = [
    { label: t.nav.home, view: 'home' },
    { label: t.nav.category, view: 'category' },
    { label: t.nav.shop, view: 'shop' },
    { label: t.nav.about, view: 'about' },
    { label: t.nav.contact, view: 'contact' },
  ];

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onNavigate('shop');
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB]">
      {/* Top Dark Contact, Language Switcher & Social Strip */}
      <div className="bg-[#141414] text-white text-xs">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <a
            href="tel:01626804220"
            className="inline-flex items-center gap-2 text-neutral-200 hover:text-white transition-colors font-mono"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>01626804220</span>
          </a>

          <div className="flex items-center gap-4">
            {/* Language Switcher EN / বাং */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded border border-white/20 overflow-hidden text-[11px] font-semibold"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-2 py-0.5 transition-colors cursor-pointer ${
                  lang === 'en' ? 'bg-white text-[#111315]' : 'text-neutral-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('bn')}
                className={`px-2 py-0.5 transition-colors cursor-pointer ${
                  lang === 'bn' ? 'bg-white text-[#111315]' : 'text-neutral-300 hover:text-white'
                }`}
              >
                বাং
              </button>
            </div>

            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-neutral-300 hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-neutral-300 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 6.186C2 7.746 2 12 2 12s0 4.254.418 5.814a2.506 2.506 0 0 0 1.768 1.768C5.746 20 12 20 12 20s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 16.254 22 12 22 12s0-4.254-.418-5.814zM10 15.464V8.536L16 12l-6 3.464z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="flex items-center gap-2 shrink-0 cursor-pointer text-left"
        >
          <div className="w-9 h-9 rounded-md border border-[#E5E7EB] bg-white flex items-center justify-center">
            <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
              <path
                d="M16 4c-5 0-9 3.5-9 8.5 0 6.2 9 14.5 9 14.5s9-8.3 9-14.5C25 7.5 21 4 16 4z"
                fill="none"
                stroke="#EA580C"
                strokeWidth="2.2"
              />
              <path
                d="M11 14l2.5-4 2.5 3 2.5-3 2.5 4"
                fill="none"
                stroke="#111315"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="leading-none">
            <span className="block font-display text-[10px] font-bold tracking-wider text-[#111315]">
              MUSTAKIM
            </span>
            <span className="block font-display text-[10px] font-semibold tracking-wider text-[#0F766E]">
              GLOBALS
            </span>
          </div>
        </button>

        {/* Center Nav Links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-semibold tracking-wide text-[#111315]"
        >
          {navLinks.map((item) => {
            const isActive = activeView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isActive
                    ? 'border-[#111315] text-[#111315]'
                    : 'border-transparent text-[#374151] hover:text-[#111315]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('track')}
            className={`hidden sm:inline-block text-[13px] font-medium whitespace-nowrap cursor-pointer ${
              activeView === 'track'
                ? 'text-[#111315] underline underline-offset-4'
                : 'text-[#374151] hover:text-[#111315]'
            }`}
          >
            {t.trackOrder}
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search clothing"
            className="p-1.5 text-[#111315] hover:text-[#EA580C] transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          <span aria-hidden="true" className="hidden sm:block w-px h-5 bg-[#E5E7EB]" />

          <button
            type="button"
            onClick={() => {
              onNavigate('shop');
              onToggleWishlistFilter();
            }}
            aria-label="Saved items"
            className="relative p-1.5 text-[#111315] hover:text-[#EB4D4B] transition-colors cursor-pointer"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#111315] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            className="relative p-1.5 text-[#111315] hover:text-[#EA580C] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#111315] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden p-1.5 text-[#111315] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#E5E7EB] bg-[#FAFAFA] px-4 sm:px-6 py-3">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-[1280px] mx-auto flex items-center gap-3"
          >
            <Search className="w-4 h-4 text-[#6B7280] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeView !== 'shop') onNavigate('shop');
              }}
              placeholder={t.searchPlaceholder}
              autoFocus
              className="flex-1 bg-transparent text-sm text-[#111315] placeholder:text-[#9CA3AF] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-xs font-medium text-[#6B7280] hover:text-[#111315] cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="text-[#6B7280] hover:text-[#111315] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-white px-4 py-3 space-y-1">
          {navLinks.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => {
                onNavigate(item.view);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left py-2 px-2 text-sm font-semibold rounded ${
                activeView === item.view ? 'bg-[#F6F4EB] text-[#111315]' : 'text-[#374151]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              onNavigate('track');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 px-2 text-sm font-medium text-[#374151]"
          >
            {t.trackOrder}
          </button>
        </div>
      )}
    </header>
  );
}
