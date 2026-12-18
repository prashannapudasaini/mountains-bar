import { SITE_INFO } from '../../data/siteData';
import { useModal } from '../../context/ModalContext';
import { GoldStar } from '../GoldStar';

export default function HeroBanner() {
  const { openReservation } = useModal();

  return (
    <section className="relative h-[100svh] min-h-[620px] sm:min-h-[680px] max-h-[1040px] w-full overflow-hidden flex items-center justify-center bg-[#141312]">
      {/* Fullscreen Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/assets/hero-slide-02.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/assets/mountain-preview.mp4" type="video/mp4" />
      </video>

      {/* Dark 50% Overlay + Subtle Obsidian Edge Vignette */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B19]/75 via-transparent to-black/35 pointer-events-none" />

      {/* Center Display Headline */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center select-none">
        <div className="mx-auto flex max-w-[34rem] items-center justify-center gap-2 text-[#DBA543] text-[9px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.25em] mb-4">
          <GoldStar className="w-2.5 h-2.5" />
          <span>{SITE_INFO.subtitle}</span>
          <GoldStar className="w-2.5 h-2.5" />
        </div>
        <h1 className="font-serif font-light text-white text-[clamp(2.8rem,10vw,6.25rem)] leading-[1.03] tracking-normal mb-2">
          Where
          <br />
          Taste Meets
        </h1>
        <div
          className="text-white/95 text-[clamp(5rem,19vw,13.75rem)] leading-[0.32] pointer-events-none"
          style={{ fontFamily: "'Herr Von Muellerhoff', cursive" }}
        >
          elegance
        </div>
        <p className="mt-8 sm:mt-14 max-w-xl mx-auto text-xs sm:text-sm text-white/80 tracking-wide leading-relaxed px-2">
          Hand-ground whole spices, 18-hour slow-simmered curries, clay-oven
          tandoor classics, and botanical cocktails served nightly in the Grand
          Quarter.
        </p>
      </div>

      {/* Left Vertical Social Rail */}
      <div className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-5">
        <span className="w-[1px] h-7 bg-white/75" />
        <ul className="flex flex-col items-center gap-5">
          {SITE_INFO.socials.map((s) => (
            <li key={s.label} className="flex flex-col items-center gap-4">
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] font-semibold tracking-widest text-white hover:text-[#DBA543] transition-colors"
              >
                {s.label}
              </a>
              <GoldStar className="w-2.5 h-2.5 opacity-85" />
            </li>
          ))}
        </ul>
        <span className="w-[1px] h-7 bg-white/75" />
      </div>

      {/* Right Vertical Phone Rail */}
      <div className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-5">
        <span className="w-[1px] h-7 bg-white/75" />
        <a
          href={`tel:${SITE_INFO.phone.replace(/[^+\d]/g, '')}`}
          className="text-[13px] tracking-[2px] text-white hover:text-[#DBA543] transition-colors whitespace-nowrap"
          style={{ writingMode: 'vertical-rl' }}
        >
          {SITE_INFO.phone}
        </a>
        <span className="w-[1px] h-7 bg-white/75" />
      </div>

      {/* Rotating Circular "Book Now" Stamp */}
      <button
        type="button"
        onClick={openReservation}
        aria-label="Book a Table"
        className="absolute right-5 bottom-5 sm:right-12 sm:bottom-12 z-20 w-[112px] h-[112px] sm:w-[141px] sm:h-[141px] rounded-full bg-[#1C1B19] border border-[#DBA543] flex items-center justify-center group cursor-pointer shadow-2xl"
      >
        <svg
          viewBox="0 0 500 500"
          className="absolute inset-[5%] w-[90%] h-[90%] animate-rotate-text"
        >
          <path
            id="heroBookCirclePath"
            d="M 250, 250 m -200, 0 a 200,200 0 1,1 400,0 a 200,200 0 1,1 -400,0"
            fill="none"
          />
          <text
            fill="#ffffff"
            fontSize="48"
            fontWeight="500"
            letterSpacing="11"
            className="uppercase"
          >
            <textPath href="#heroBookCirclePath" startOffset="0%">
              Book Now . Book Now . Book Now .
            </textPath>
          </text>
        </svg>
        <span className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          <img
            src="/assets/dinner-table-2.png"
            alt="Reserve table"
            className="w-full h-full object-contain invert brightness-200"
          />
        </span>
      </button>

      {/* Bottom Center Signature Obsidian Curve Notch */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="310"
        height="155"
        viewBox="0 0 310 155"
        className="hidden md:block absolute -bottom-px left-1/2 -translate-x-1/2 z-10 pointer-events-none"
      >
        <path
          fill="#1C1B19"
          d="M0.428,155.011 C90.619,142.124 142.169,90.688 155.083,0.685 C167.937,90.657 219.455,142.094 309.639,154.903"
        />
      </svg>
    </section>
  );
}
