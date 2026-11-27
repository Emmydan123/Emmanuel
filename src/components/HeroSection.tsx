import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreCollection: () => void;
}

const ASSURANCES = [
  {
    index: '01',
    title: 'Solid European Timber',
    detail: 'FSC-certified kiln-dried oak and ash',
  },
  {
    index: '02',
    title: '10-Year Structural Warranty',
    detail: 'Guaranteed mortise joinery and brass',
  },
  {
    index: '03',
    title: '48-Hour Studio Dispatch',
    detail: 'In-stock pieces ship insured worldwide',
  },
  {
    index: '04',
    title: '30-Day Home Trial',
    detail: 'Complimentary scheduled return pickup',
  },
];

export function HeroSection({ onExploreCollection }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#E2E2DC]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-8 pb-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Architectural Statement & Single Primary CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[#5C5C58] mb-5">
                Copenhagen Studio · Small-Batch Architectural Goods
              </p>

              <h1 className="font-serif text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-[#141413] text-balance mb-6">
                Objects shaped for quiet permanence.
              </h1>

              <p className="text-[15px] md:text-base leading-relaxed text-[#4A4A46] max-w-[44ch] mb-8">
                Architectural lighting, solid timber seating, and hand-thrown mineral stoneware
                designed in Copenhagen for residential and studio spaces.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-[#141413] text-[#F7F7F5] hover:bg-[#1E3A5F] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>

                <a
                  href="#atelier"
                  className="text-sm font-medium text-[#141413] underline underline-offset-4 decoration-[#141413]/35 hover:decoration-[#141413] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
                >
                  Read Craftsmanship Notes
                </a>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-3 pt-10 text-xs text-[#5C5C58]">
              <span>Autumn 2026 Release</span>
              <span aria-hidden="true">·</span>
              <span>6 Numbered Editions</span>
              <span aria-hidden="true">·</span>
              <span>Ships Direct from Atelier</span>
            </div>
          </div>

          {/* Right Column: Full-Height 16:9 Architectural Showcase */}
          <div className="lg:col-span-7">
            <div className="h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[480px] bg-[#EFEFEA] border border-[#E2E2DC] overflow-hidden">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackLabel="Klint & Form Architectural Living Showcase"
                className="w-full h-full lg:h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Specification Strip */}
        <div className="mt-10 pt-8 border-t border-[#E2E2DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {ASSURANCES.map((item) => (
            <div key={item.index} className="flex flex-col gap-1">
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-medium text-[#1E3A5F] tabular-nums">
                  {item.index}
                </span>
                <h2 className="text-sm font-semibold text-[#141413]">
                  {item.title}
                </h2>
              </div>
              <p className="text-xs text-[#5C5C58] leading-relaxed pl-6">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
