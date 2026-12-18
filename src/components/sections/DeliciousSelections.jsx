import { Link } from 'react-router-dom';
import { CATEGORY_SELECTIONS } from '../../data/siteData';
import { SectionHeading } from '../GoldStar';

export default function DeliciousSelections() {
  return (
    <section className="relative py-20 md:py-28 bg-[#1C1B19] overflow-hidden">
      {/* Giant Faint Script Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-0 right-0 bottom-4 text-center text-white/[0.035] text-[170px] sm:text-[280px] lg:text-[420px] leading-[0.5] whitespace-nowrap"
        style={{ fontFamily: "'Herr Von Muellerhoff', cursive" }}
      >
        our menu
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <SectionHeading
            eyebrow="Special Fine Dine"
            title="Delicious Selections"
            className="mb-4"
          />
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            Explore twenty handcrafted Indian culinary classics and botanical bar
            creations—from flaky spiced samosas and clay-oven tikkas to royal
            biryani and saffron-kissed mithai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 items-start">
          {CATEGORY_SELECTIONS.map((item) => (
            <div
              key={item.id}
              className={`group text-center ${item.offset ? 'md:mt-16' : ''}`}
            >
              <Link to={item.to} className="block arched-frame mb-7 bg-[#141312]">
                <div className="aspect-[10/11] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Link>

              {item.itemCountLabel && (
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-1.5">
                  {item.itemCountLabel}
                </p>
              )}

              <Link
                to={item.to}
                className="inline-block font-serif text-3xl lg:text-[36px] font-light text-white hover:text-[#DBA543] transition-colors mb-3"
              >
                {item.title}
              </Link>

              <p className="text-white/75 text-sm md:text-[15px] max-w-xs mx-auto mb-5 leading-relaxed">
                {item.description}
              </p>

              <Link
                to={item.to}
                className="relative inline-block text-[12px] font-bold uppercase tracking-[0.2em] text-[#DBA543] pb-1.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-[#DBA543] after:scale-x-50 group-hover:after:scale-x-100 after:transition-transform after:duration-300"
              >
                view menu
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
