import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import type { Product, ProductVariant } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, variant: ProductVariant, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handlePurchase = () => {
    if (!activeVariant) return;
    onAddToBag(product, activeVariant, quantity);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#141413]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#F7F7F5] border border-[#DCDCD5] shadow-xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white border border-[#E2E2DC] text-[#141413] hover:bg-[#141413] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A5F]"
        >
          <X className="w-4 h-4" strokeWidth={1.75} />
        </button>

        {/* Left Column: Studio Image & Technical Dimensions */}
        <div className="md:col-span-6 bg-[#EFEFEA] p-6 md:p-8 flex flex-col justify-between gap-6 border-b md:border-b-0 md:border-r border-[#E2E2DC]">
          <div className="aspect-[4/3] w-full bg-white border border-[#E2E2DC] overflow-hidden">
            <ResilientImage
              src={product.image}
              alt={product.alt}
              fallbackLabel={product.name}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-[#DCDCD5] text-xs">
            <div>
              <dt className="text-[#5C5C58] uppercase tracking-wider mb-1">Dimensions</dt>
              <dd className="font-medium text-[#141413] tabular-nums">{product.dimensions}</dd>
            </div>
            <div>
              <dt className="text-[#5C5C58] uppercase tracking-wider mb-1">Net Weight</dt>
              <dd className="font-medium text-[#141413] tabular-nums">{product.weight}</dd>
            </div>
            <div>
              <dt className="text-[#5C5C58] uppercase tracking-wider mb-1">Workshop Origin</dt>
              <dd className="font-medium text-[#141413]">{product.origin}</dd>
            </div>
            <div>
              <dt className="text-[#5C5C58] uppercase tracking-wider mb-1">Dispatch</dt>
              <dd className="font-medium text-[#141413]">{product.leadTime}</dd>
            </div>
          </dl>
        </div>

        {/* Right Column: Contiguous Purchase Module */}
        <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6 bg-white">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5C5C58] mb-3 pr-10">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.sku}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#1E3A5F] font-medium">{product.availability}</span>
            </div>

            <h2
              id="pdp-title"
              className="font-serif text-2xl md:text-3xl font-medium text-[#141413] leading-tight mb-2"
            >
              {product.name}
            </h2>

            <p className="text-xl font-semibold text-[#141413] tabular-nums mb-5">
              ${product.price.toLocaleString()}
            </p>

            <p className="text-sm text-[#4A4A46] leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Material Variant Swatches */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="uppercase tracking-wider text-[#5C5C58]">Finish</span>
                <span className="font-medium text-[#141413]">{activeVariant?.name}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {product.variants.map((variant) => {
                  const isSelected = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1E3A5F] ${
                        isSelected
                          ? 'border-[#141413] bg-[#F7F7F5] text-[#141413]'
                          : 'border-[#DCDCD5] bg-white text-[#5C5C58] hover:border-[#141413]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 border border-black/15 shrink-0"
                        style={{ backgroundColor: variant.swatchHex }}
                        aria-hidden="true"
                      />
                      <span>{variant.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E2E2DC] space-y-4">
            <div className="flex items-stretch gap-3">
              {/* Quantity Stepper */}
              <div className="inline-flex items-center border border-[#DCDCD5] bg-[#F7F7F5] shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-11 flex items-center justify-center text-[#141413] hover:bg-[#E2E2DC] transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
                <span className="w-10 text-center text-sm font-medium text-[#141413] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(12, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-11 flex items-center justify-center text-[#141413] hover:bg-[#E2E2DC] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
              </div>

              {/* Primary Add to Bag CTA */}
              <button
                type="button"
                onClick={handlePurchase}
                className="flex-1 h-11 px-6 text-sm font-medium bg-[#141413] text-[#F7F7F5] hover:bg-[#1E3A5F] transition-colors whitespace-nowrap cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                Add to Bag — ${(product.price * quantity).toLocaleString()}
              </button>
            </div>

            <p className="text-xs text-[#5C5C58] leading-relaxed">
              Care: {product.careNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
