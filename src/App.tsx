/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AtelierSection } from './components/AtelierSection';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CollectionSection } from './components/CollectionSection';
import { FooterSection } from './components/FooterSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import {
  PRODUCTS,
  type Product,
  type ProductCategory,
  type ProductVariant,
} from './data/catalog';

const STORAGE_KEY = 'klint_form_bag_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [showPromoBanner, setShowPromoBanner] = useState(true);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as CartItem[];
      }
    } catch {
      // Ignore storage read failures in restricted contexts
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write failures in restricted contexts
    }
  }, [cartItems]);

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const addToBag = (product: Product, variant: ProductVariant, quantity: number) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.product.id === product.id && entry.variant.id === variant.id,
      );
      if (existingIndex > -1) {
        return prev.map((entry, idx) =>
          idx === existingIndex
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry,
        );
      }
      return [...prev, { product, variant, quantity }];
    });

    setToastMessage(`${product.name} (${variant.name}) added to bag`);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleQuickAdd = (product: Product) => {
    const defaultVariant = product.variants[0];
    if (!defaultVariant) return;
    addToBag(product, defaultVariant, 1);
  };

  const handleUpdateQuantity = (
    productId: string,
    variantId: string,
    delta: number,
  ) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId && entry.variant.id === variantId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter(
        (entry) => !(entry.product.id === productId && entry.variant.id === variantId),
      ),
    );
  };

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#141413]">
      <Header
        bagCount={totalBagCount}
        showPromoBanner={showPromoBanner}
        onDismissPromo={() => setShowPromoBanner(false)}
        onOpenBag={() => setIsBagOpen(true)}
        onSelectCategory={setSelectedCategory}
      />

      <main className="flex-1">
        <HeroSection onExploreCollection={scrollToCollection} />

        <CollectionSection
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onQuickAdd={handleQuickAdd}
          onInspectProduct={setInspectedProduct}
        />

        <AtelierSection />
      </main>

      <FooterSection onSelectCategory={setSelectedCategory} />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToBag={addToBag}
      />

      <CartDrawer
        isOpen={isBagOpen}
        items={cartItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setCartItems([])}
      />

      {/* Non-intrusive Bag Feedback Toast */}
      {toastMessage && !isBagOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-sm bg-[#141413] text-[#F7F7F5] border border-white/15 px-4 py-3 shadow-lg flex items-center justify-between gap-4 text-xs"
        >
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsBagOpen(true);
            }}
            className="font-semibold underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer hover:text-white"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
