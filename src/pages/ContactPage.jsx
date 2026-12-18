import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { SITE_INFO } from '../data/siteData';
import { SectionHeading } from '../components/GoldStar';
import ElegantButton from '../components/ElegantButton';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="A taste of perfection in every dish - fine dining with a modern twist"
        image="/assets/intro-bg-1-1.jpg"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      {/* Info + Image Band */}
      <section className="py-20 bg-[#1C1B19]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="arched-frame bg-[#141312]">
              <img
                src="/assets/gal-bg-01.jpg"
                alt="Mountain Bar & Restaurant interior"
                loading="lazy"
                decoding="async"
                className="w-full h-[460px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <SectionHeading eyebrow="Visit Us" title="Our Location" align="left" />

            <div className="space-y-5 text-white/80">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#DBA543] mt-1 shrink-0" />
                <div>
                  <h4 className="font-serif text-xl text-white">Address</h4>
                  <p className="text-sm">{SITE_INFO.contactAddress}</p>
                  <p className="text-sm text-white/60">{SITE_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#DBA543] mt-1 shrink-0" />
                <div>
                  <h4 className="font-serif text-xl text-white">Opening Hours</h4>
                  <p className="text-sm uppercase tracking-wider">{SITE_INFO.hoursLunch}</p>
                  <p className="text-sm uppercase tracking-wider">{SITE_INFO.hoursDinner}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#DBA543] mt-1 shrink-0" />
                <div>
                  <h4 className="font-serif text-xl text-white">Call</h4>
                  <a
                    href={`tel:${SITE_INFO.phoneContact.replace(/[^+\d]/g, '')}`}
                    className="text-sm text-[#DBA543] hover:underline"
                  >
                    {SITE_INFO.phoneContact}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#DBA543] mt-1 shrink-0" />
                <div>
                  <h4 className="font-serif text-xl text-white">Email</h4>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-sm text-[#DBA543] hover:underline"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Information Strip */}
      <section className="py-12 bg-[#141312] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
          <div className="p-6 border border-white/15 bg-[#1C1B19]">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-2">
              Valet &amp; Parking
            </span>
            <p className="text-sm text-white/75 leading-relaxed">
              Complimentary valet service Thursday–Sunday from 5:30 pm directly at
              our Grand Quarter entrance, plus adjacent covered garage parking.
            </p>
          </div>
          <div className="p-6 border border-white/15 bg-[#1C1B19]">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-2">
              Private Events Desk
            </span>
            <p className="text-sm text-white/75 leading-relaxed">
              Planning a wedding reception, corporate dinner, or milestone party?
              Our events director arranges private tastings for groups of 16 to 300.
            </p>
          </div>
          <div className="p-6 border border-white/15 bg-[#1C1B19]">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-2">
              Dress Code &amp; Accessibility
            </span>
            <p className="text-sm text-white/75 leading-relaxed">
              Smart casual or evening cocktail attire welcomed. Step-free elevator
              access is available throughout our dining room, bar, and banquet hall.
            </p>
          </div>
        </div>
      </section>

      {/* Message Form */}
      <section className="py-20 bg-[#141312]/60 border-y border-white/10">
        <div className="max-w-[860px] mx-auto px-5 md:px-10">
          <div className="text-center mb-10">
            <SectionHeading eyebrow="Write to us" title="Message Us" />
            <p className="text-sm text-white/75 mt-3">
              Contact us – we aim to reply within 24 hours and are happy to help!
            </p>
          </div>

          <div className="pattern-bg border border-white/15 p-6 sm:p-10">
            {sent ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#DBA543] mx-auto" />
                <h4 className="font-serif text-2xl text-white">Message Sent</h4>
                <p className="text-sm text-white/75">
                  Thank you, {form.name}. Our concierge team will respond within 24 hours.
                </p>
                <ElegantButton onClick={() => setSent(false)}>
                  Send Another Message
                </ElegantButton>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="elegant-input"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="elegant-input"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="elegant-input"
                  />
                </div>
                <textarea
                  rows={5}
                  required
                  placeholder="Your Message *"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="elegant-input resize-none"
                />
                <div className="text-center pt-2">
                  <ElegantButton type="submit">Send Message</ElegantButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="h-[400px] w-full bg-[#141312]">
        <iframe
          title="Mountain Bar & Restaurant Location"
          src="https://www.openstreetmap.org/export/embed.html?bbox=2.332%2C48.858%2C2.362%2C48.874&layer=mapnik"
          className="w-full h-full border-0 grayscale invert contrast-125 opacity-80"
          loading="lazy"
        />
      </section>
    </>
  );
}
