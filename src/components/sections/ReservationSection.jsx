import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Users } from 'lucide-react';
import { SITE_INFO } from '../../data/siteData';
import { SectionHeading } from '../GoldStar';
import ElegantButton from '../ElegantButton';

export default function ReservationSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '2',
    date: '',
    time: '19:00',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="reservation" className="py-20 md:py-28 bg-[#1C1B19]">
      <div className="max-w-[960px] mx-auto px-5 md:px-10">
        <div className="text-center mb-10">
          <SectionHeading eyebrow="Online Reservation" title="Book A Table" />
          <p className="text-white/75 text-sm sm:text-base mt-3">
            Booking request{' '}
            <a
              href={`tel:${SITE_INFO.phone.replace(/[^+\d]/g, '')}`}
              className="text-[#DBA543] font-semibold hover:underline"
            >
              {SITE_INFO.phone}
            </a>{' '}
            or fill out the reservation form below for immediate confirmation
          </p>
        </div>

        {/* 3-Card Concierge Details Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 text-center">
          <div className="border border-white/15 bg-[#141312] p-4">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-1">
              Dining Hours &amp; Seating
            </span>
            <p className="text-xs text-white/75">
              Lunch 10:00 am – 3:30 pm • Dinner &amp; Bar Lounge until 10:30 pm daily
            </p>
          </div>
          <div className="border border-white/15 bg-[#141312] p-4">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-1">
              Dress Code &amp; Valet
            </span>
            <p className="text-xs text-white/75">
              Smart casual evening attire • Complimentary valet Thu–Sun from 5:30 pm
            </p>
          </div>
          <div className="border border-white/15 bg-[#141312] p-4">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-1">
              Dietary &amp; Celebrations
            </span>
            <p className="text-xs text-white/75">
              Vegan, gluten-free &amp; halal kitchens • Private dining up to 140 guests
            </p>
          </div>
        </div>

        <div className="pattern-bg border border-white/15 p-6 sm:p-10 md:p-12 shadow-2xl">
          {sent ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-[#DBA543] mx-auto" />
              <h3 className="font-serif text-3xl text-white">
                Table Request Received
              </h3>
              <p className="text-white/75 max-w-md mx-auto text-sm">
                Thank you, {form.name}. We look forward to welcoming your party of{' '}
                {form.guests}
                {form.date ? ` on ${form.date}` : ''} at {form.time}.
              </p>
              <div className="pt-2">
                <ElegantButton onClick={() => setSent(false)}>
                  Make Another Booking
                </ElegantButton>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="elegant-input"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="elegant-input"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="elegant-input"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="relative">
                  <Users className="w-4 h-4 text-[#DBA543] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="elegant-input pl-11 appearance-none cursor-pointer"
                  >
                    {['1 Person', '2 Persons', '3 Persons', '4 Persons', '5 Persons', '6 Persons', '7+ Persons'].map(
                      (g, idx) => (
                        <option key={g} value={String(idx + 1)} className="bg-[#141312]">
                          {g}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#DBA543] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="elegant-input pl-11"
                  />
                </div>

                <div className="relative">
                  <Clock className="w-4 h-4 text-[#DBA543] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="elegant-input pl-11 appearance-none cursor-pointer"
                  >
                    {['11:00', '12:00', '13:00', '14:00', '18:00', '19:00', '20:00', '21:00', '22:00'].map(
                      (t) => (
                        <option key={t} value={t} className="bg-[#141312]">
                          {t}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <textarea
                rows={4}
                required
                placeholder="Message *"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="elegant-input resize-none"
              />

              <div className="text-center pt-2">
                <ElegantButton type="submit" className="min-w-[220px]">
                  Send Message
                </ElegantButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
