import { Star, MapPin, ArrowUpRight } from 'lucide-react';
import { TESTIMONIALS } from '../../data/siteData';
import { SectionHeading } from '../GoldStar';

export default function TestimonialsSection() {
  return (
    <section className="py-12 md:py-28 bg-obsidian-bg border-y border-white/10">
      <div className="max-w-360 mx-auto px-5 md:px-10">
        <div className="text-center mb-6 md:mb-10">
          <SectionHeading
            eyebrow="A word from our guests"
            title="Gathered around the table"
            className="mb-3"
          />
          <p className="text-sm text-white/65 max-w-2xl mx-auto">
            Stories shared by guests who came for the food and stayed for the warmth.
          </p>
        </div>

        <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-3 lg:gap-6">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="flex w-[72%] shrink-0 snap-center flex-col border border-gold/20 bg-obsidian-elevated p-3.5 sm:p-5 md:w-auto md:min-h-72 shadow-[0_12px_36px_rgba(0,0,0,0.16)]"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-9 w-9 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${review.avatarColor}`}>
                  {review.name.split(/\s|&/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('')}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-sans text-base font-bold tracking-normal text-white">{review.name}</h3>
                  <p className="text-xs text-white/55">{review.role}</p>
                </div>
                <span aria-label="Google review" className="bg-linear-to-br from-[#4285F4] via-[#34A853] to-[#EA4335] bg-clip-text text-xl font-black text-transparent">G</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/55">
                <span className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </span>
                <span>{review.period}</span>
                <span aria-hidden="true">·</span>
                <span>{review.date}</span>
              </div>

              <h4 className="mt-3 font-serif text-base md:text-lg leading-tight text-gold-light">{review.title}</h4>
              <p className="mt-2 md:mt-3 flex-1 text-xs md:text-[13px] leading-[1.6] text-white/75 line-clamp-4 md:line-clamp-none">{review.quote}</p>

              <div className="mt-4 border-t border-white/10 pt-3">
                <span className="inline-flex max-w-full items-center gap-1.5 border border-gold/30 bg-gold/8 px-2.5 py-1 text-xs font-semibold tracking-wide text-gold-light">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{review.experience}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" />
                </span>
                <p className="mt-2 text-xs text-white/50">{review.visitType}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
