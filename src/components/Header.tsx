import { ShoppingBag, X } from 'lucide-react';
import type { ProductCategory } from '../data/catalog';

interface HeaderProps {
  bagCount: number;
  showPromoBanner: boolean;
  onDismissPromo: () => void;
  onOpenBag: () => void;
  onSelectCategory: (category: 'All' | ProductCategory) => void;
}

export function Header({
  bagCount,
  showPromoBanner,
  onDismissPromo,
  onOpenBag,
  onSelectCategory,
}: HeaderProps) {
  const handleCategoryNav = (category: 'All' | ProductCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {showPromoBanner && (
        <div className="bg-[#141413] text-[#F7F7F5] h-8 px-4 flex items-center justify-center relative text-xs tracking-wide">
          <p className="truncate pr-8 font-normal">
            Complimentary white-glove delivery on orders over $450 · Autumn 2026 Release
          </p>
          <button
            type="button"
            onClick={onDismissPromo}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#C5C5BE] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-white rounded"
          >
            <X className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>
        </div>
      )}

      <header className="bg-[#F7F7F5]/95 backdrop-blur-sm border-b border-[#E2E2DC]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element brand wordmark */}
          <a
            href="#top"
            className="font-serif text-xl md:text-2xl font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] rounded-sm"
          >
            Klint &amp; Form
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C5C58]"
          >
            <button
              type="button"
              onClick={() => handleCategoryNav('All')}
              className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#141413]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
            >
              Collection
            </button>
            <button
              type="button"
              onClick={() => handleCategoryNav('Lighting')}
              className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#141413]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
            >
              Lighting
            </button>
            <button
              type="button"
              onClick={() => handleCategoryNav('Seating')}
              className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#141413]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
            >
              Seating
            </button>
            <a
              href="#atelier"
              className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#141413]/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
            >
              Atelier
            </a>
            <a
              href="#showrooms"
              className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#141413]/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
            >
              Showrooms
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag, ${bagCount} items`}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-medium bg-[#141413] text-[#F7F7F5] hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
              <span className="tabular-nums">Bag ({bagCount})</span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
