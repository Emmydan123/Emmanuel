import { useMemo, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import type { Product, ProductCategory } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface CollectionSectionProps {
  products: Product[];
  selectedCategory: 'All' | ProductCategory;
  onSelectCategory: (category: 'All' | ProductCategory) => void;
  onQuickAdd: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Lighting',
  'Seating',
  'Objects',
];

export function CollectionSection({
  products,
  selectedCategory,
  onSelectCategory,
  onQuickAdd,
  onInspectProduct,
}: CollectionSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.materialSummary.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleAdd = (product: Product) => {
    onQuickAdd(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1400);
  };

  const resetFilters = () => {
    onSelectCategory('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section id="collection" className="py-16 md:py-24 border-b border-[#E2E2DC]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Section Heading & Count */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#5C5C58] mb-2">
              Curated Index
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-[#141413]">
              Autumn 2026 Collection
            </h2>
          </div>

          <p className="text-sm text-[#5C5C58] tabular-nums">
            Showing {filteredProducts.length} of {products.length} architectural pieces
          </p>
        </div>

        {/* Interactive Filter, Search & Sort Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#E2E2DC]">
          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="inline-flex items-center gap-1 p-1 bg-[#EFEFEA] border border-[#E2E2DC] self-start overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-1.5 text-xs md:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                    isActive
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#5C5C58] hover:text-[#141413]'
                  }`}
                >
                  {category === 'All' ? 'All Pieces' : category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#5C5C58] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search piece or material..."
                aria-label="Search collection"
                className="w-full h-10 pl-9 pr-8 text-sm bg-white border border-[#DCDCD5] text-[#141413] placeholder:text-[#8A8A84] focus:outline-none focus:border-[#1E3A5F] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C5C58] hover:text-[#141413] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="catalog-sort" className="text-xs text-[#5C5C58] whitespace-nowrap">
                Sort
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 px-3 text-sm bg-white border border-[#DCDCD5] text-[#141413] focus:outline-none focus:border-[#1E3A5F] cursor-pointer"
              >
                <option value="featured">Featured Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* 3-Column Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 px-6 text-center bg-white border border-[#E2E2DC]">
            <p className="font-serif text-xl text-[#141413] mb-2">
              No pieces match your current filter.
            </p>
            <p className="text-sm text-[#5C5C58] mb-6">
              Try clearing your search query or viewing the complete Autumn 2026 release.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 text-sm font-medium bg-[#141413] text-[#F7F7F5] hover:bg-[#1E3A5F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const isAdded = recentlyAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-white border border-[#E2E2DC] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  {/* 4:3 Studio Product Photography */}
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    aria-label={`View specifications for ${product.name}`}
                    className="relative aspect-[4/3] w-full bg-[#EFEFEA] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1E3A5F]"
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.alt}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Uniform Metadata & Baseline Action */}
                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5C5C58] mb-2">
                        <span>{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            product.availability === 'Limited Run'
                              ? 'text-[#1E3A5F] font-medium'
                              : ''
                          }
                        >
                          {product.availability}
                        </span>
                      </div>

                      <h3 className="text-base font-semibold text-[#141413] leading-snug mb-1">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="text-left hover:underline underline-offset-4 decoration-[#141413]/40 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A5F]"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="text-xs text-[#5C5C58] truncate">
                        {product.materialSummary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EFEFEA] flex items-center justify-between gap-4">
                      <span className="text-[15px] font-semibold text-[#141413] tabular-nums">
                        ${product.price.toLocaleString()}
                      </span>

                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="text-xs font-medium text-[#5C5C58] hover:text-[#141413] underline underline-offset-4 decoration-[#DCDCD5] hover:decoration-[#141413] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Details
                        </button>

                        <button
                          type="button"
                          onClick={() => handleAdd(product)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                            isAdded
                              ? 'bg-[#1E3A5F] text-white'
                              : 'bg-[#141413] text-[#F7F7F5] hover:bg-[#1E3A5F]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" strokeWidth={2} />
                              <span>Added</span>
                            </>
                          ) : (
                            <span>Add to Bag</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
