import { useState } from 'react';
import type { ProductCategory } from '../data/catalog';

interface FooterSectionProps {
  onSelectCategory: (category: 'All' | ProductCategory) => void;
}

export function FooterSection({ onSelectCategory }: FooterSectionProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const jumpToCategory = (category: 'All' | ProductCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="showrooms" className="bg-[#141413] text-[#F7F7F5]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-16 md:py-20">
        {/* Top Row: Private Dispatch Signup */}
        <div className="pb-14 mb-14 border-b border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A6A69E] mb-3">
              Quarterly Studio Dispatch
            </p>
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-white text-balance">
              Receive private notice before numbered batches open.
            </h2>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="p-4 bg-white/5 border border-white/15 text-sm text-white">
                Subscribed — Autumn catalog and batch release notices will arrive quarterly.
              </div>
            ) : (
              <form onSubmit={handleDispatchSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <label htmlFor="dispatch-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="dispatch-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="architect@studio.com"
                    className="w-full h-11 px-4 text-sm bg-white/5 border border-white/20 text-white placeholder:text-[#8A8A84] focus:outline-none focus:border-white"
                  />
                  {error && <p className="text-xs text-[#FCA5A5] mt-1.5">{error}</p>}
                </div>
                <button
                  type="submit"
                  className="h-11 px-6 text-sm font-medium bg-[#F7F7F5] text-[#141413] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Dispatch
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Row: Brand, Navigation & Showrooms */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-4 space-y-3">
            <a href="#top" className="font-serif text-2xl font-medium text-white inline-block">
              Klint &amp; Form
            </a>
            <p className="text-sm text-[#A6A69E] max-w-[34ch] leading-relaxed">
              Architectural lighting, solid timber seating, and Bornholm mineral stoneware crafted
              for lasting interiors.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A6A69E]">
              Collection
            </h3>
            <ul className="space-y-2 text-sm text-[#E2E2DC]">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('All')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
                >
                  All Pieces
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('Lighting')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
                >
                  Architectural Lighting
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('Seating')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
                >
                  Solid Timber Seating
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('Objects')}
                  className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
                >
                  Ceramic Objects
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A6A69E]">
              Copenhagen Showroom
            </h3>
            <p className="text-sm text-[#E2E2DC] leading-relaxed">
              Bredgade 45, Ground Gallery
              <br />
              1260 København K, Denmark
              <br />
              Tue–Sat · 10:00–17:30
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A6A69E]">
              Trade &amp; Care
            </h3>
            <p className="text-sm text-[#E2E2DC] leading-relaxed">
              studio@klintandform.dk
              <br />
              +45 33 14 28 90
              <br />
              10-Year Structural Warranty
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8A8A84]">
          <p>© 2026 Klint &amp; Form ApS. All rights reserved.</p>
          <p>FSC-Certified European Timber · Ships Worldwide from Copenhagen</p>
        </div>
      </div>
    </footer>
  );
}
