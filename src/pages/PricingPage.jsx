import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { FAQS, PRICING_PLANS } from '../data/siteData';
import { SectionHeading } from '../components/GoldStar';
import ElegantButton from '../components/ElegantButton';
import { useModal } from '../context/ModalContext';
import ReservationSection from '../components/sections/ReservationSection';
import RecentUpdatesSection from '../components/sections/RecentUpdatesSection';

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const { openReservation } = useModal();

  return (
    <>
      <PageBanner
        title="Pricing Plans"
        image="/assets/intro-bg-1-1.jpg"
        breadcrumbs={[{ label: 'Pricing Plans' }]}
      />

      {/* 3 Package Cards */}
      <section className="py-20 bg-[#1C1B19]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative p-8 sm:p-10 flex flex-col justify-between text-center border transition-transform hover:-translate-y-1 ${
                plan.featured
                  ? 'pattern-bg border-[#DBA543] shadow-2xl'
                  : 'bg-[#141312] border-white/15'
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#DBA543] text-black text-[11px] font-bold uppercase tracking-widest">
                  {plan.badge}
                </span>
              )}

              <div>
                <img
                  src={plan.icon}
                  alt={plan.name}
                  className="w-16 h-16 mx-auto mb-6 object-contain"
                />
                <h3 className="font-serif text-2xl text-white mb-4">{plan.name}</h3>

                <div className="flex items-baseline justify-center gap-1 mb-8">
                  <span className="text-xl text-[#DBA543] font-serif">$</span>
                  <span className="font-serif text-6xl text-white font-light">
                    {plan.price}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-white/60">
                    /{plan.unit}
                  </span>
                </div>

                <ul className="space-y-3.5 text-sm text-white/80 mb-8 text-left">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3 pb-3 border-b border-white/10 last:border-b-0">
                      <Check className="w-4 h-4 text-[#DBA543] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ElegantButton
                onClick={openReservation}
                variant={plan.featured ? 'gold' : 'outline'}
                className="w-full"
              >
                Order Now
              </ElegantButton>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="py-20 bg-[#141312]/60 border-y border-white/10">
        <div className="max-w-[860px] mx-auto px-5 md:px-10">
          <SectionHeading
            eyebrow="Answers to your queries"
            title="Clarifying Common Inquiries"
            className="mb-12"
          />

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`border transition-colors ${
                    isOpen ? 'border-[#DBA543] bg-[#1C1B19]' : 'border-white/15 bg-[#141312]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer"
                  >
                    <span className="font-serif text-xl text-white">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#DBA543] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-white/75 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ReservationSection />
      <RecentUpdatesSection />
    </>
  );
}
