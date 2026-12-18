import { Star } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import ReservationSection from '../components/sections/ReservationSection';
import RecentUpdatesSection from '../components/sections/RecentUpdatesSection';
import { TESTIMONIALS } from '../data/siteData';

export default function TestimonialsPage() {
  return (
    <>
      <PageBanner
        title="Testimonials"
        image="/assets/intro-bg-1-1.jpg"
        breadcrumbs={[{ label: 'Testimonials' }]}
      />

      {/* Platform Summary Strip */}
      <section className="py-16 bg-[#1C1B19]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
          {[
            { platform: 'Google Reviews', score: '4.9 / 5.0', count: '1,240+ Verified Diners' },
            { platform: 'TripAdvisor', score: '5.0 / 5.0', count: 'Travelers’ Choice 2025' },
            { platform: 'OpenTable', score: '4.9 / 5.0', count: '98% Would Recommend' },
          ].map((card) => (
            <div
              key={card.platform}
              className="border border-white/15 bg-[#141312] p-7 text-center"
            >
              <div className="flex justify-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#DBA543] text-[#DBA543]" />
                ))}
              </div>
              <h3 className="font-serif text-2xl text-white mb-1">{card.platform}</h3>
              <p className="font-serif text-3xl text-[#DBA543] mb-1">{card.score}</p>
              <p className="text-xs uppercase tracking-widest text-white/60">
                {card.count}
              </p>
            </div>
          ))}
        </div>
      </section>

      <TestimonialsSection />

      {/* All Reviews Grid */}
      <section className="py-20 bg-[#1C1B19]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="border border-white/15 bg-[#141312] p-7 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#DBA543] text-[#DBA543]" />
                  ))}
                </div>
                <p className="font-serif italic text-lg text-white/90 leading-relaxed mb-6">
                  “{t.quote}”
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border border-[#DBA543]/60"
                />
                <div>
                  <h4 className="font-serif text-lg text-white">{t.name}</h4>
                  <p className="text-xs uppercase tracking-wider text-[#DBA543]">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ReservationSection />
      <RecentUpdatesSection />
    </>
  );
}
