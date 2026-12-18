import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, Clock, Phone, Mail } from 'lucide-react';
import { NAV_ITEMS, SITE_INFO } from '../data/siteData';
import { useModal } from '../context/ModalContext';
import ElegantButton from './ElegantButton';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { openReservation, infoDrawerOpen, setInfoDrawerOpen } = useModal();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setInfoDrawerOpen(false);
  }, [location.pathname, setInfoDrawerOpen]);

  const isActive = (item) => {
    if (item.to === '/' && location.pathname === '/') return true;
    if (item.to !== '/' && location.pathname.startsWith(item.to)) return true;
    return false;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#1C1B19]/95 backdrop-blur-md shadow-[0_6px_25px_rgba(0,0,0,0.45)] border-b border-[#DBA543]/20'
            : 'bg-gradient-to-b from-black/55 to-transparent'
        }`}
      >
        <div
          className={`max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'h-[76px]' : 'h-[88px]'
          }`}
        >
          {/* Logo */}
          <Link to="/" className="shrink-0 flex items-center py-1">
            <img
              src="/assets/mountain-logo.png"
              alt="Mountain Bar & Restaurant"
              className="h-14 md:h-16 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-105"
            />
          </Link>

          {/* Flat Desktop Navigation (No Dropdowns) */}
          <nav className="hidden xl:flex items-center justify-center">
            <ul className="flex items-center gap-0 2xl:gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item);
                return (
                  <li key={item.label} className="h-20 flex items-center">
                    <Link
                      to={item.to}
                      className={`relative px-2 2xl:px-4 h-full flex items-center text-[11px] 2xl:text-[12px] font-bold uppercase tracking-[0.1em] transition-colors ${
                        active ? 'text-[#DBA543]' : 'text-white hover:text-[#DBA543]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="absolute bottom-5 left-4 right-4 h-[1px] bg-[#DBA543]" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Controls: Reservation & Info/Mobile Drawer */}
          <div className="flex items-center gap-4 md:gap-5">
            <div className="hidden sm:block">
              <ElegantButton onClick={openReservation} className="!h-11 !px-6">
                Reservation
              </ElegantButton>
            </div>

            <button
              type="button"
              onClick={() => setInfoDrawerOpen(true)}
              aria-label="Open menu and restaurant info"
              className="p-2 text-white hover:text-[#DBA543] transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Side Drawer (Mobile Nav + Desktop Info Panel) */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          infoDrawerOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-xs"
          onClick={() => setInfoDrawerOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-full max-w-[380px] bg-[#141312] border-l border-white/15 p-7 md:p-9 overflow-y-auto transition-transform duration-300 ${
            infoDrawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between pb-6 border-b border-white/15">
            <img
              src="/assets/mountain-logo.png"
              alt="Mountain Bar & Restaurant"
              className="h-16 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setInfoDrawerOpen(false)}
              className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white hover:border-[#DBA543] hover:text-[#DBA543] transition-colors cursor-pointer"
              aria-label="Close drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Direct Navigation */}
          <div className="xl:hidden py-6 border-b border-white/15 space-y-2">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setInfoDrawerOpen(false)}
                  className={`block py-2.5 border-b border-white/10 text-sm font-bold uppercase tracking-[1.4px] transition-colors ${
                    active ? 'text-[#DBA543]' : 'text-white hover:text-[#DBA543]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4">
              <ElegantButton
                onClick={() => {
                  setInfoDrawerOpen(false);
                  openReservation();
                }}
                className="w-full"
              >
                Reservation
              </ElegantButton>
            </div>
          </div>

          {/* Restaurant Visit Us Details */}
          <div className="py-8 text-center space-y-6">
            <div>
              <h4 className="font-serif text-2xl text-white mb-2">Visit Us</h4>
              <p className="text-sm text-white/75 flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4 text-[#DBA543] shrink-0" />
                <span>{SITE_INFO.address}</span>
              </p>
            </div>

            <div className="space-y-1 text-sm text-white/75">
              <div className="flex items-center justify-center gap-2 text-[#DBA543] font-semibold uppercase tracking-wider text-xs mb-2">
                <Clock className="w-4 h-4" />
                <span>Opening Hours</span>
              </div>
              <p>{SITE_INFO.hoursLunch}</p>
              <p>{SITE_INFO.hoursDinner}</p>
            </div>

            <div className="pt-4 border-t border-white/15 space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-[#DBA543] font-bold">
                Booking Request
              </p>
              <a
                href={`tel:${SITE_INFO.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-center justify-center gap-2 font-serif text-2xl text-white hover:text-[#DBA543] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#DBA543]" />
                <span>{SITE_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center justify-center gap-2 text-sm text-white/70 hover:text-[#DBA543] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#DBA543]" />
                <span>{SITE_INFO.email}</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
