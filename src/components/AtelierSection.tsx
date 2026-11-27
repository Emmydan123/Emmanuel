import { ATELIER_IMAGE, ATELIER_PRINCIPLES } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function AtelierSection() {
  return (
    <section id="atelier" className="py-16 md:py-24 bg-[#EFEFEA] border-b border-[#E2E2DC]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Documentary Workshop Photography */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="aspect-[4/3] w-full bg-white border border-[#DCDCD5] overflow-hidden">
              <ResilientImage
                src={ATELIER_IMAGE.src}
                alt={ATELIER_IMAGE.alt}
                fallbackLabel="Copenhagen Joinery & Material Atelier"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Adjacent Claim-to-Proof Architect Testimonial */}
            <figure className="p-6 md:p-7 bg-white border border-[#DCDCD5]">
              <blockquote className="font-serif text-lg md:text-xl text-[#141413] leading-relaxed mb-4">
                “Every Aarhus chair and Vester pendant we installed four years ago has settled into
                the salt air without joint movement or finish flaking. Clients ask about the timber
                grain before anything else in the room.”
              </blockquote>
              <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-4 border-t border-[#EFEFEA] text-xs text-[#5C5C58]">
                <div>
                  <span className="font-semibold text-[#141413]">Henrik Lindholm</span>
                  <span aria-hidden="true"> · </span>
                  <span>Principal Architect, Nordkyst Studio</span>
                </div>
                <span className="tabular-nums text-[#1E3A5F] font-medium">
                  14 coastal projects · 0.4% replacement rate
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Numbered Material & Joinery Principles */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider uppercase text-[#5C5C58] mb-3">
              Materials &amp; Provenance
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-[#141413] text-balance mb-5">
              Built in numbered editions, never seasonal volume.
            </h2>
            <p className="text-[15px] text-[#4A4A46] leading-relaxed max-w-[54ch] mb-10">
              Our Copenhagen and Jutland workshops work directly with single-forest sawmills, local
              bronze foundries, and Bornholm ceramicists. Each piece carries an embossed maker mark
              and serial ledger entry.
            </p>

            <div className="divide-y divide-[#DCDCD5] border-y border-[#DCDCD5]">
              {ATELIER_PRINCIPLES.map((principle) => (
                <div key={principle.number} className="py-6 first:pt-5 last:pb-5">
                  <h3 className="text-base font-semibold text-[#141413] mb-1.5 flex items-baseline gap-3">
                    <span className="text-xs font-medium text-[#1E3A5F] tabular-nums">
                      {principle.number}
                    </span>
                    <span>{principle.title}</span>
                  </h3>
                  <p className="text-sm text-[#4A4A46] leading-relaxed pl-8">
                    {principle.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
