import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Check } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1C1B19] pt-10 pb-8 border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        {/* 3-Column Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Dining Photo */}
          <div className="lg:col-span-3 hidden lg:block overflow-hidden border border-white/10">
            <img
              src="/assets/book-table-bg.jpg"
              alt="Mountain Bar & Restaurant dining ambience"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover min-h-[420px] hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Center Patterned Contact & Newsletter Box */}
          <div className="lg:col-span-6 pattern-bg border border-[#DBA543]/25 px-6 sm:px-12 py-12 text-center flex flex-col justify-between">
            <div>
              <Link to="/" className="inline-block mb-4">
                <img
                  src="/assets/mountain-logo.png"
                  alt="Mountain Bar & Restaurant"
                  className="h-24 sm:h-28 w-auto mx-auto drop-shadow-[0_4px_14px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-105"
                />
              </Link>

              <p className="text-xs text-white/70 max-w-md mx-auto leading-relaxed mb-5">
                Royal Indian fine dining, 900°F clay-tandoor classics, and spiced
                botanical craft cocktails served nightly in the Grand Quarter.
              </p>

              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#DBA543] mb-2">
                Visit Us
              </p>
              <p className="text-white/85 text-sm mb-1">{SITE_INFO.address}</p>
              <p className="text-white/75 text-sm mb-1">{SITE_INFO.hoursDaily}</p>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="block text-white/80 hover:text-[#DBA543] text-sm mb-2 transition-colors"
              >
                {SITE_INFO.email}
              </a>
              <p className="text-sm text-white/85">
                Booking Request:{' '}
                <a
                  href={`tel:${SITE_INFO.phone.replace(/[^+\d]/g, '')}`}
                  className="text-[#DBA543] font-semibold hover:underline"
                >
                  {SITE_INFO.phone}
                </a>
              </p>
            </div>

            {/* Ornamental Diamond Divider */}
            <div className="my-7 flex items-center justify-center gap-3">
              <span className="h-[1px] w-14 bg-white/20" />
              <span className="w-2 h-2 border border-[#DBA543] rotate-45" />
              <span className="w-2 h-2 border border-[#DBA543] rotate-45" />
              <span className="w-2 h-2 border border-[#DBA543] rotate-45" />
              <span className="h-[1px] w-14 bg-white/20" />
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-serif text-2xl text-white mb-1">Our Newsletter</h4>
              <p className="text-sm text-white/70 mb-5">
                Subscribe us &amp; Get 25% Off. Get latest updates.
              </p>

              {subscribed ? (
                <div className="inline-flex items-center gap-2 px-5 py-3 bg-[#1C1B19] border border-[#DBA543]/60 text-[#DBA543] text-sm">
                  <Check className="w-4 h-4" />
                  <span>Thank you for subscribing! Present this confirmation for 25% off your next dining visit.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="max-w-md mx-auto flex flex-col sm:flex-row gap-2"
                >
                  <div className="relative flex-1">
                    <img
                      src="/assets/envelope.svg"
                      alt=""
                      className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 opacity-70 pointer-events-none"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      className="w-full h-[50px] bg-[#1C1B19] border border-white/20 pl-11 pr-4 text-sm text-white placeholder:text-white/50 outline-none focus:border-[#DBA543]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-[50px] px-7 bg-[#DBA543] text-black text-xs font-bold uppercase tracking-[1.6px] hover:bg-white transition-colors cursor-pointer shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Dining Photo */}
          <div className="lg:col-span-3 hidden lg:block overflow-hidden border border-white/10">
            <img
              src="/assets/gallery-2-big.jpg"
              alt="Mountain Bar & Restaurant fine dining table"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover min-h-[420px] hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        {/* Quick Navigation Strip */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
          {[
            ['Home', '/'],
            ['About', '/about-us'],
            ['Menu', '/menu'],
            ['Services', '/services'],
            ['Gallery', '/gallery'],
            ['Blog', '/blog'],
            ['Contact', '/contact'],
          ].map(([label, to]) => (
            <Link
              key={to}
              to={to}
              className="hover:text-[#DBA543] transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Bottom Copyright & Social Bar */}
        <div className="mt-6 pt-6 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/65 tracking-wider">
          <p>© 2026 Mountain Bar &amp; Restaurant. All Rights Reserved.</p>

          <div className="flex items-center gap-5 uppercase font-semibold">
            {SITE_INFO.footerSocials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="text-white/75 hover:text-[#DBA543] transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <span>
              Fine Dining &amp;{' '}
              <span className="text-[#DBA543]">Craft Cocktails</span>
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-9 h-9 border border-white/25 flex items-center justify-center text-white hover:border-[#DBA543] hover:text-[#DBA543] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
