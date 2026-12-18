import { Star } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ServicesSection from '../components/sections/ServicesSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import ReservationSection from '../components/sections/ReservationSection';
import { SectionHeading } from '../components/GoldStar';
import { TESTIMONIALS } from '../data/siteData';
import ElegantButton from '../components/ElegantButton';

const SERVICE_BANDS = [
  {
    eyebrow: 'fine dining',
    title: 'Luxury Full-service Restaurant',
    description:
      'An intimate candlelit dining room offering attentive tableside service, sommelier wine & cocktail pairings, and multi-course Indian tasting menus curated nightly by Chef Lorenzo.',
    highlights: [
      '84-seat main dining room & 22-seat botanical cocktail bar',
      'Curated 5-course Royal Tasting Menu with spirit pairings',
      'Dedicated vegan, gluten-free & customizable spice preparation',
    ],
    image: '/assets/book-table-bg.jpg',
    cta: { label: 'View Menu', to: '/menu' },
    reverse: false,
  },
  {
    eyebrow: 'Banquet Hall',
    title: 'Elegant Banquet Hall Dining',
    description:
      'Opulent private dining salons tailored for milestone celebrations, sangeet receptions, weddings, corporate galas, and executive dinners with bespoke floral and audio styling.',
    highlights: [
      'Private Banquet Salon accommodating up to 140 seated guests',
      'Custom-printed menus, private bar & dedicated hospitality captain',
      'Flexible family-style, plated tasting, or royal buffet service',
    ],
    image: '/assets/gallery-2-big.jpg',
    cta: { label: 'View Gallery', to: '/gallery' },
    reverse: true,
  },
  {
    eyebrow: 'outdoor catering',
    title: 'Premium Event Catering & Service',
    description:
      'Our mobile kitchen and white-glove service team bring Mountain’s complete tasting menus, live clay-tandoor stations, artisanal bar program, and architectural tablescapes to your chosen venue.',
    highlights: [
      'Full-service off-site catering for 30 to 300+ guests',
      'Live charcoal tandoor & street-chaat action stations',
      'Signature copper serviceware, linens, and botanical bar setup',
    ],
    image: '/assets/indian-celebration.jpg',
    cta: { label: 'Contact Us', to: '/contact' },
    reverse: false,
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        image="/assets/intro-bg-1-1.jpg"
        breadcrumbs={[{ label: 'Our Services' }]}
      />

      <section className="py-20 bg-[#1C1B19] space-y-24">
        {SERVICE_BANDS.map((band) => (
          <div
            key={band.title}
            className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            <div className={`lg:col-span-6 ${band.reverse ? 'lg:order-2' : ''}`}>
              <div className="arched-frame bg-[#141312]">
                <img
                  src={band.image}
                  alt={band.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[420px] object-cover"
                />
              </div>
            </div>
            <div className={`lg:col-span-6 space-y-6 ${band.reverse ? 'lg:order-1' : ''}`}>
              <SectionHeading
                eyebrow={band.eyebrow}
                title={band.title}
                align="left"
                titleClassName="!text-3xl sm:!text-4xl lg:!text-5xl"
              />
              <p className="text-white/75 leading-relaxed">{band.description}</p>
              {band.highlights && (
                <ul className="space-y-2 text-sm text-white/80 border-l-2 border-[#DBA543]/60 pl-4">
                  {band.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              )}
              <ElegantButton to={band.cta.to}>{band.cta.label}</ElegantButton>
            </div>
          </div>
        ))}
      </section>

      <ServicesSection />

      {/* Testimonials & Diner Ratings (Embedded inside Services) */}
      <section id="testimonials" className="py-16 bg-[#1C1B19] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeading
            eyebrow="Guest Acclaim"
            title="Verified Diner Ratings"
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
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
        </div>
      </section>

      <TestimonialsSection />

      {/* Individual Diner Reviews Grid */}
      <section className="py-20 bg-[#1C1B19]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="border border-white/15 bg-[#141312] p-7 flex flex-col justify-between"
            >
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
                  loading="lazy"
                  decoding="async"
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
    </>
  );
}
