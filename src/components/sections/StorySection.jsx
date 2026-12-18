import { Play } from 'lucide-react';
import { SITE_INFO } from '../../data/siteData';
import { useModal } from '../../context/ModalContext';
import { SectionHeading } from '../GoldStar';
import ElegantButton from '../ElegantButton';

export default function StorySection({ variant = 'home' }) {
  const { openVideo } = useModal();

  return (
    <section className="py-20 md:py-28 bg-[#1C1B19] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {variant === 'home' ? (
          <div className="text-center max-w-5xl mx-auto mb-16">
            <SectionHeading eyebrow="our story" className="mb-3" />
            <h2 className="font-serif font-light text-white text-3xl sm:text-5xl lg:text-[62px] leading-[1.2] flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <span>Enjoy Every Moment at Mountain</span>
              <img
                src="/assets/dishes/punjabi-samosa.jpg"
                alt="Punjabi Samosa starters"
                loading="lazy"
                decoding="async"
                className="inline-block w-16 sm:w-24 h-10 sm:h-14 object-cover rounded-full border border-[#DBA543]/60"
              />
              <span>Starters, Royal</span>
              <img
                src="/assets/dishes/butter-chicken.jpg"
                alt="Butter Chicken royal curry"
                loading="lazy"
                decoding="async"
                className="inline-block w-16 sm:w-24 h-10 sm:h-14 object-cover rounded-full border border-[#DBA543]/60"
              />
              <span>Curries &amp;</span>
              <img
                src="/assets/dishes/mango-lassi.jpg"
                alt="Alphonso Mango Lassi"
                loading="lazy"
                decoding="async"
                className="inline-block w-16 sm:w-24 h-10 sm:h-14 object-cover rounded-full border border-[#DBA543]/60"
              />
              <span>Drinks</span>
            </h2>
          </div>
        ) : (
          <div className="text-center max-w-4xl mx-auto mb-16">
            <SectionHeading
              eyebrow="our story"
              title="Where Exquisite Flavors Meet Elegant Ambiance for an Unforgettable Fine Dining Experience!"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text & Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-white/85 text-base leading-[1.85]">
              At Mountain Bar &amp; Restaurant, royal Indian culinary heritage meets
              modern obsidian luxury. Every morning our spice masters dry-toast and
              stone-grind over forty whole botanicals—from Kashmiri saffron and
              Tellicherry peppercorns to green cardamom and roasted fenugreek.
            </p>
            <p className="text-white/70 text-sm sm:text-base leading-[1.85]">
              In our open hearth kitchen, black urad lentils simmer overnight over
              charcoal embers while clay tandoors blaze at 900°F to blister fresh
              garlic naan and char hand-skewered kebabs—paired seamlessly with our
              botanical craft cocktail lounge.
            </p>

            {/* Heritage Metric Strip */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/15 text-center sm:text-left">
              <div>
                <div className="font-serif text-2xl sm:text-3xl text-[#DBA543]">25+</div>
                <div className="text-[11px] uppercase tracking-wider text-white/65">
                  Years Culinary Heritage
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl sm:text-3xl text-[#DBA543]">40+</div>
                <div className="text-[11px] uppercase tracking-wider text-white/65">
                  Whole Roasted Spices
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl sm:text-3xl text-[#DBA543]">900°F</div>
                <div className="text-[11px] uppercase tracking-wider text-white/65">
                  Live Clay Tandoor
                </div>
              </div>
            </div>

            {/* 2 Feature Icon Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-2">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 shrink-0 rounded-full bg-[#141312] border border-[#DBA543]/30 flex items-center justify-center p-3">
                  <img
                    src="/assets/s-icon-5x.png"
                    alt="Hygienic Food"
                    className="w-9 h-9 object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-xl text-white mb-1">
                    Hygienic Food
                  </h4>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Pristine culinary standards with farm-to-table organic ingredients.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-16 h-16 shrink-0 rounded-full bg-[#141312] border border-[#DBA543]/30 flex items-center justify-center p-3">
                  <img
                    src="/assets/s-icon-6x.png"
                    alt="Fresh Ambience"
                    className="w-9 h-9 object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-xl text-white mb-1">
                    Fresh Ambience
                  </h4>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Warm candlelit tables and serene acoustics for timeless evenings.
                  </p>
                </div>
              </div>
            </div>

            {/* Booking Phone + CTA */}
            <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#DBA543] font-bold mb-1">
                  Booking Request :
                </p>
                <a
                  href={`tel:${SITE_INFO.phoneSecondary.replace(/[^+\d]/g, '')}`}
                  className="font-serif text-2xl sm:text-3xl text-white hover:text-[#DBA543] transition-colors"
                >
                  {SITE_INFO.phoneSecondary}
                </a>
              </div>

              <ElegantButton to="/about-us">Learn More</ElegantButton>
            </div>
          </div>

          {/* Right Arched Dining Photo + Floating Dish Video Trigger */}
          <div className="lg:col-span-6 relative pb-10 sm:pb-0 sm:pl-12">
            <div className="arched-frame bg-[#141312] shadow-2xl">
              <img
                src="/assets/book-table-bg.jpg"
                alt="Mountain Bar & Restaurant candlelit interior"
                loading="lazy"
                decoding="async"
                className="w-full h-[460px] sm:h-[540px] object-cover"
              />
            </div>

            {/* Overlapping Circular Dish + Gold Play Button */}
            <div className="absolute -bottom-2 left-2 sm:left-0 w-44 h-44 sm:w-56 sm:h-56 rounded-full p-2 bg-[#1C1B19] border border-[#DBA543]/50 shadow-2xl">
              <img
                src="/assets/dishes/hyderabadi-dum-biryani.jpg"
                alt="Hyderabadi Dum Biryani"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-full"
              />
              <button
                type="button"
                onClick={() => openVideo(SITE_INFO.youtubeId)}
                aria-label="Play restaurant story video"
                className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#DBA543] text-black flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
              >
                <span className="absolute inset-0 rounded-full bg-[#DBA543] animate-pulse-ring" />
                <Play className="w-5 h-5 fill-current ml-0.5 relative z-10" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
