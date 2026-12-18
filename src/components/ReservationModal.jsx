import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Users, X } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { GoldStar } from './GoldStar';
import ElegantButton from './ElegantButton';

export default function ReservationModal() {
  const { reservationOpen, closeReservation } = useModal();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '2 Persons',
    date: '',
    time: '19:00',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') closeReservation();
    };
    if (reservationOpen) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [reservationOpen, closeReservation]);

  if (!reservationOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    closeReservation();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-[#1C1B19] border border-[#DBA543]/40 p-6 sm:p-10 shadow-2xl max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close reservation modal"
          className="absolute top-5 right-5 w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:border-[#DBA543] hover:text-[#DBA543] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-[#DBA543] text-xs font-bold uppercase tracking-[0.2em] mb-2">
            <GoldStar />
            <span>Online Booking</span>
            <GoldStar />
          </div>
          <h3 className="font-serif text-3xl sm:text-4xl text-white">
            Table Reservation
          </h3>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-5">
            <CheckCircle2 className="w-14 h-14 text-[#DBA543] mx-auto" />
            <h4 className="font-serif text-2xl text-white">
              Reservation Request Confirmed
            </h4>
            <p className="text-white/75 max-w-md mx-auto text-sm">
              Thank you, <span className="text-white font-semibold">{form.name}</span>.
              We have reserved a table for{' '}
              <span className="text-[#DBA543]">{form.guests}</span>
              {form.date ? ` on ${form.date}` : ''} at{' '}
              <span className="text-[#DBA543]">{form.time}</span>. A confirmation has been
              sent to {form.email || 'your contact'}.
            </p>
            <div className="pt-2">
              <ElegantButton onClick={resetAndClose}>Done</ElegantButton>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                required
                placeholder="Phone Number *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="elegant-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="relative">
                <Users className="w-4 h-4 text-[#DBA543] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className="elegant-input pl-11 appearance-none cursor-pointer"
                >
                  {['1 Person', '2 Persons', '3 Persons', '4 Persons', '5 Persons', '6 Persons', '7+ Persons'].map(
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

            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="elegant-input"
            />

            <textarea
              rows={3}
              placeholder="Special requests, allergies, or celebration notes..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="elegant-input resize-none"
            />

            <div className="pt-2 text-center">
              <ElegantButton type="submit" className="w-full sm:w-auto min-w-[220px]">
                Book A Table
              </ElegantButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
