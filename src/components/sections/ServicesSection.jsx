import { SERVICES_LIST } from '../../data/siteData';
import { SectionHeading } from '../GoldStar';
import ElegantButton from '../ElegantButton';

export default function ServicesSection() {
  const leftServices = SERVICES_LIST.slice(0, 2);
  const rightServices = SERVICES_LIST.slice(2, 4);

  return (
    <section className="py-20 md:py-28 bg-[#1C1B19]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionHeading
            eyebrow="our services"
            title="Perfect Spaces for Every Occasion"
            className="mb-4"
          />
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            Whether reserving an intimate booth for two, hosting a 140-guest
            banquet gala, or booking our live mobile tandoor catering team,
            Mountain crafts bespoke hospitality around every gathering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left 2 Cards */}
          <div className="lg:col-span-4 space-y-12">
            {leftServices.map((s) => (
              <div
                key={s.id}
                className="flex flex-row lg:flex-row-reverse items-start gap-5 text-left lg:text-right"
              >
                <div className="w-16 h-16 shrink-0 rounded-full bg-[#141312] border border-[#DBA543]/35 flex items-center justify-center p-3">
                  <img src={s.icon} alt={s.title} className="w-9 h-9 object-contain" />
                </div>
                <div>
                  {s.capacity && (
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-1">
                      {s.capacity}
                    </span>
                  )}
                  <h4 className="font-serif text-2xl text-white mb-2">{s.title}</h4>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Center Tall Arched Photo */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="arched-frame w-full max-w-[360px] bg-[#141312] shadow-2xl">
              <img
                src="/assets/indian-celebration.jpg"
                alt="Guests celebrating at Mountain Bar & Restaurant"
                loading="lazy"
                decoding="async"
                className="w-full h-[460px] object-cover"
              />
            </div>
          </div>

          {/* Right 2 Cards */}
          <div className="lg:col-span-4 space-y-12">
            {rightServices.map((s) => (
              <div key={s.id} className="flex items-start gap-5 text-left">
                <div className="w-16 h-16 shrink-0 rounded-full bg-[#141312] border border-[#DBA543]/35 flex items-center justify-center p-3">
                  <img src={s.icon} alt={s.title} className="w-9 h-9 object-contain" />
                </div>
                <div>
                  {s.capacity && (
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-1">
                      {s.capacity}
                    </span>
                  )}
                  <h4 className="font-serif text-2xl text-white mb-2">{s.title}</h4>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <ElegantButton to="/contact">Contact Us</ElegantButton>
        </div>
      </div>
    </section>
  );
}
