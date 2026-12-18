import { CULINARY_PILLARS, TASTING_EXPERIENCE } from '../../data/siteData';
import { useModal } from '../../context/ModalContext';
import { GoldStar, SectionHeading } from '../GoldStar';
import ElegantButton from '../ElegantButton';

export default function CulinaryPhilosophySection() {
  const { openReservation } = useModal();

  return (
    <section className="py-12 md:py-28 bg-[#1C1B19] border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Top Philosophy Heading + 4 Craft Pillars */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-14">
          <SectionHeading
            eyebrow="our craft"
            title="The Mountain Philosophy"
            className="mb-4"
          />
          <p className="text-white/75 text-[13px] sm:text-base leading-relaxed">
            Every evening at Mountain Bar &amp; Restaurant unites time-honored Indian
            royal kitchens, glowing live charcoal tandoors, and an atmospheric craft
            cocktail bar built around toasted spices and botanical infusions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-8 md:mb-16">
          {CULINARY_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="border border-white/15 bg-[#141312] p-4 md:p-7 flex flex-col justify-between hover:border-[#DBA543]/60 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-2 md:mb-5">
                  <span className="font-serif text-2xl md:text-3xl text-[#DBA543] font-light">
                    {pillar.number}
                  </span>
                  <GoldStar className="w-3 h-3 opacity-80" />
                </div>
                <h3 className="font-serif text-lg md:text-2xl text-white mb-1.5 md:mb-3">
                  {pillar.title}
                </h3>
                <p className="text-xs md:text-sm text-white/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-3 md:mt-6 h-[1px] w-12 bg-[#DBA543]/50" />
            </div>
          ))}
        </div>

        {/* Bottom Royal 5-Course Tasting Journey & Craft Bar Spotlight */}
        <div className="pattern-bg border border-[#DBA543]/30 p-4 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-start">
            {/* Left: 5-Course Progression */}
            <div className="lg:col-span-7 space-y-4 md:space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-[#DBA543] text-xs font-bold uppercase tracking-[0.2em] mb-2">
                  <GoldStar className="w-2.5 h-2.5" />
                  <span>{TASTING_EXPERIENCE.eyebrow}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-4xl text-white mb-2 md:mb-3">
                  {TASTING_EXPERIENCE.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {TASTING_EXPERIENCE.description}
                </p>
              </div>

              <div className="space-y-2 md:space-y-4 pt-2 border-t border-white/15">
                {TASTING_EXPERIENCE.courses.map((c) => (
                  <div
                    key={c.course}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 pb-2 md:pb-3 border-b border-white/10 last:border-b-0"
                  >
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[#DBA543] font-bold">
                        {c.course}
                      </span>
                      <span className="font-serif text-base md:text-xl text-white">
                        {c.name}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-white/70 sm:text-right max-w-sm">
                      {c.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Pricing & Craft Bar Lounge Pairing */}
            <div className="lg:col-span-5 bg-[#1C1B19]/90 border border-white/15 p-4 sm:p-8 space-y-4 md:space-y-6">
              <div className="flex items-baseline justify-between border-b border-white/15 pb-5">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#DBA543] font-bold block mb-1">
                    Tasting Menu
                  </span>
                  <span className="font-serif text-3xl md:text-4xl text-white">
                    ${TASTING_EXPERIENCE.pricePerGuest}
                  </span>
                  <span className="text-xs text-white/60 ml-1">/ guest</span>
                </div>
                <div className="text-right">
                  <span className="text-xs uppercase tracking-[0.2em] text-white/60 block mb-1">
                    Bar Pairing
                  </span>
                  <span className="font-serif text-2xl text-[#DBA543]">
                    +${TASTING_EXPERIENCE.pairingPrice}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-serif text-xl md:text-2xl text-white mb-2">
                  {TASTING_EXPERIENCE.barHighlightTitle}
                </h4>
                <p className="text-sm text-white/75 leading-relaxed">
                  {TASTING_EXPERIENCE.barHighlightText}
                </p>
              </div>

              <ul className="space-y-2 text-xs text-white/75 border-t border-white/10 pt-4">
                <li>• Available nightly from 5:30 pm to 10:00 pm</li>
                <li>• Vegetarian &amp; gluten-free tasting menus prepared on request</li>
                <li>• Served for tables of two or more guests</li>
              </ul>

              <div className="pt-2">
                <ElegantButton onClick={openReservation} className="w-full">
                  Reserve Tasting Table
                </ElegantButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
