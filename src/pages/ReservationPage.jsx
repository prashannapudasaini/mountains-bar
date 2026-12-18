import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Users } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ReservationSection from '../components/sections/ReservationSection';
import { SectionHeading } from '../components/GoldStar';
import ElegantButton from '../components/ElegantButton';
import { SITE_INFO } from '../data/siteData';

const TIME_SLOTS = [
  '11:30',
  '12:30',
  '13:30',
  '18:00',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:30',
];

export default function ReservationPage({ variant = 'metform' }) {
  const [selectedDate, setSelectedDate] = useState('2026-12-20');
  const [selectedSlot, setSelectedSlot] = useState('19:30');
  const [guests, setGuests] = useState('2 Persons');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [booked, setBooked] = useState(false);

  const pageTitle =
    variant === 'calendar'
      ? 'Appointment Booking'
      : variant === 'opentable'
        ? 'OpenTable Reservation'
        : 'Book A Table';

  return (
    <>
      <PageBanner
        title={pageTitle}
        image="/assets/intro-bg-1-1.jpg"
        breadcrumbs={[{ label: pageTitle }]}
      />

      {variant === 'calendar' && (
        <section className="py-20 bg-[#1C1B19]">
          <div className="max-w-[980px] mx-auto px-5 md:px-10">
            <SectionHeading
              eyebrow="Select Date & Time"
              title="Booking Calendar"
              className="mb-12"
            />

            <div className="pattern-bg border border-white/15 p-6 sm:p-10">
              {booked ? (
                <div className="text-center py-8 space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-[#DBA543] mx-auto" />
                  <h3 className="font-serif text-3xl text-white">
                    Appointment Confirmed
                  </h3>
                  <p className="text-sm text-white/75">
                    Reserved for <span className="text-[#DBA543]">{guests}</span> on{' '}
                    <span className="text-white">{selectedDate}</span> at{' '}
                    <span className="text-[#DBA543]">{selectedSlot}</span>.
                  </p>
                  <ElegantButton onClick={() => setBooked(false)}>
                    Book Another Slot
                  </ElegantButton>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBooked(true);
                  }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-3">
                        1. Choose Date
                      </label>
                      <input
                        type="date"
                        required
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="elegant-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-3">
                        2. Party Size
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="elegant-input cursor-pointer"
                      >
                        {['1 Person', '2 Persons', '4 Persons', '6 Persons', '8 Persons'].map(
                          (g) => (
                            <option key={g} value={g} className="bg-[#141312]">
                              {g}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-3">
                      3. Available Seating Times
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-3 text-sm font-semibold border transition-colors cursor-pointer ${
                            selectedSlot === slot
                              ? 'bg-[#DBA543] border-[#DBA543] text-black'
                              : 'border-white/20 text-white/80 hover:border-[#DBA543]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="elegant-input"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="elegant-input"
                    />
                  </div>

                  <div className="text-center">
                    <ElegantButton type="submit">Confirm Appointment</ElegantButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      )}

      {variant === 'opentable' && (
        <section className="py-20 bg-[#1C1B19]">
          <div className="max-w-[960px] mx-auto px-5 md:px-10 text-center">
            <SectionHeading
              eyebrow="Powered by OpenTable"
              title="Book A Table"
              className="mb-4"
            />
            <p className="text-white/75 text-sm mb-10">
              Instant seating confirmation at {SITE_INFO.address}
            </p>

            <div className="pattern-bg border border-[#DBA543]/40 p-6 sm:p-10">
              {booked ? (
                <div className="py-6 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#DBA543] mx-auto" />
                  <h4 className="font-serif text-2xl text-white">
                    Table Held via OpenTable
                  </h4>
                  <p className="text-sm text-white/75">
                    {guests} • {selectedDate} at {selectedSlot}
                  </p>
                  <ElegantButton onClick={() => setBooked(false)}>Modify</ElegantButton>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBooked(true);
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center"
                >
                  <div className="relative">
                    <Users className="w-4 h-4 text-[#DBA543] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="elegant-input pl-11"
                    >
                      {['1 Person', '2 Persons', '3 Persons', '4 Persons', '6 Persons'].map(
                        (g) => (
                          <option key={g} value={g} className="bg-[#141312]">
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
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="elegant-input pl-11"
                    />
                  </div>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-[#DBA543] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={selectedSlot}
                      onChange={(e) => setSelectedSlot(e.target.value)}
                      className="elegant-input pl-11"
                    >
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t} className="bg-[#141312]">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <ElegantButton type="submit" className="w-full sm:col-span-2 lg:col-span-1">
                    Find a Table
                  </ElegantButton>
                </form>
              )}
            </div>
          </div>
        </section>
      )}

      {variant === 'metform' && <ReservationSection />}
    </>
  );
}
