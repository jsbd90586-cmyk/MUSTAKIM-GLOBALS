import { TRANSLATIONS } from '../i18n/translations';
import { ClothingCategory, Language } from '../types/store';

interface ShopSidebarProps {
  selectedCategory: ClothingCategory;
  onSelectCategory: (category: ClothingCategory) => void;
  totalWinterCount: number;
  solidCount: number;
  multiCount: number;
  lang: Language;
}

export function ShopSidebar({
  selectedCategory,
  onSelectCategory,
  totalWinterCount,
  solidCount,
  multiCount,
  lang,
}: ShopSidebarProps) {
  const t = TRANSLATIONS[lang];

  return (
    <aside className="w-full lg:w-[235px] shrink-0 space-y-6">
      <div>
        <h2 className="text-[16px] font-semibold text-[#111315] mb-4">{t.productsCategory}</h2>
        <ul className="space-y-3 text-[14px]">
          <li>
            <button
              type="button"
              onClick={() =>
                onSelectCategory(selectedCategory === 'winter-jacket' ? 'all' : 'winter-jacket')
              }
              className={`w-full flex items-center justify-between text-left transition-colors cursor-pointer ${
                selectedCategory === 'all' || selectedCategory === 'winter-jacket'
                  ? 'font-semibold text-[#111315]'
                  : 'text-[#4B5563] hover:text-[#111315]'
              }`}
            >
              <span>{t.winterJacket}</span>
              <span className="text-[#6B7280] tabular-nums font-normal">{totalWinterCount}</span>
            </button>

            <ul className="mt-3 pl-3.5 space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onSelectCategory(selectedCategory === 'solid-color' ? 'all' : 'solid-color')
                  }
                  className={`w-full flex items-center justify-between text-left transition-colors cursor-pointer ${
                    selectedCategory === 'solid-color'
                      ? 'font-semibold text-[#111315]'
                      : 'text-[#4B5563] hover:text-[#111315]'
                  }`}
                >
                  <span>{t.solidColorJacket}</span>
                  <span className="text-[#6B7280] tabular-nums font-normal">{solidCount}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onSelectCategory(selectedCategory === 'multi-color' ? 'all' : 'multi-color')
                  }
                  className={`w-full flex items-center justify-between text-left transition-colors cursor-pointer ${
                    selectedCategory === 'multi-color'
                      ? 'font-semibold text-[#111315]'
                      : 'text-[#4B5563] hover:text-[#111315]'
                  }`}
                >
                  <span>{t.multiColorJacket}</span>
                  <span className="text-[#6B7280] tabular-nums font-normal">{multiCount}</span>
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </div>

      <hr className="border-[#E5E7EB]" />
    </aside>
  );
}
