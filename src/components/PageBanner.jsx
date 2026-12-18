import { Link } from 'react-router-dom';
import { GoldStar } from './GoldStar';

export default function PageBanner({
  title,
  subtitle = 'A taste of perfection in every dish - fine dining',
  image = '/assets/intro-bg-1-1.jpg',
  breadcrumbs = [],
}) {
  return (
    <section className="relative min-h-[380px] md:min-h-[450px] flex items-center justify-center overflow-hidden pt-20 pb-16">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2.5 text-[#DBA543] text-xs md:text-sm font-bold uppercase tracking-[0.2em] mb-4">
          <GoldStar />
          <span>{subtitle}</span>
          <GoldStar />
        </div>

        <h1 className="font-serif font-light text-white text-4xl sm:text-6xl md:text-[74px] leading-tight mb-6">
          {title}
        </h1>

        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 px-5 py-2 bg-[#DBA543] text-black text-xs font-bold uppercase tracking-[1.4px]"
        >
          <Link to="/" className="hover:underline">
            Home
          </Link>
          {breadcrumbs.map((b, i) => (
            <span key={b.label} className="inline-flex items-center gap-2">
              <span>/</span>
              {b.to && i < breadcrumbs.length - 1 ? (
                <Link to={b.to} className="hover:underline">
                  {b.label}
                </Link>
              ) : (
                <span>{b.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>

      {/* Signature Bottom Emerald Curve Notch */}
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
