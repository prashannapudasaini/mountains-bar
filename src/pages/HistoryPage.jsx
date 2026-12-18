import PageBanner from '../components/PageBanner';
import { HISTORY_MILESTONES } from '../data/siteData';
import { SectionHeading } from '../components/GoldStar';
import GalleryCarouselSection from '../components/sections/GalleryCarouselSection';
import ReservationSection from '../components/sections/ReservationSection';

export default function HistoryPage() {
  return (
    <>
      <PageBanner
        title="Our History"
        subtitle="A taste of perfection in every dish - fine dining with a modern twist"
        image="/assets/intro-bg-1-1.jpg"
        breadcrumbs={[{ label: 'Our History' }]}
      />

      <section className="py-20 md:py-28 bg-[#1C1B19]">
        <div className="max-w-[1140px] mx-auto px-5 md:px-10">
          <SectionHeading
            eyebrow="our story"
            title="Delicious traditions since 1996"
            className="mb-16"
          />

          <div className="relative space-y-16">
            {/* Vertical Timeline Axis */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#DBA543]/35 -translate-x-1/2" />

            {HISTORY_MILESTONES.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.year}
                  className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
                >
                  {/* Center Year Node */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full bg-[#141312] border-2 border-[#DBA543] items-center justify-center font-serif text-lg text-[#DBA543]">
                    {item.year}
                  </div>

                  <div
                    className={`md:col-span-5 ${
                      isEven ? 'md:order-1' : 'md:order-2 md:col-start-8'
                    }`}
                  >
                    <div className="overflow-hidden border border-white/15 bg-[#141312]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-64 object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>

                  <div
                    className={`md:col-span-5 ${
                      isEven
                        ? 'md:order-2 md:col-start-8'
                        : 'md:order-1 md:text-right'
                    } space-y-3`}
                  >
                    <span className="inline-block md:hidden px-3 py-1 bg-[#DBA543] text-black text-xs font-bold uppercase tracking-widest">
                      {item.year}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <GalleryCarouselSection />
      <ReservationSection />
    </>
  );
}
