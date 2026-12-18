import ElegantButton from '../components/ElegantButton';
import { GoldStar } from '../components/GoldStar';

export default function NotFoundPage() {
  return (
    <section className="min-h-[82vh] flex items-center justify-center bg-[#1C1B19] pt-24 pb-20 px-6 text-center">
      <div className="max-w-xl space-y-6">
        <div className="inline-flex items-center gap-2.5 text-[#DBA543] text-xs font-bold uppercase tracking-[0.2em]">
          <GoldStar />
          <span>Page Not Found</span>
          <GoldStar />
        </div>
        <div className="font-serif font-light text-[110px] sm:text-[150px] leading-none text-[#DBA543]">
          404
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl text-white">
          Oops! That page can’t be found.
        </h1>
        <p className="text-white/70 text-sm sm:text-base">
          The page you are looking for might have been moved, renamed, or is
          temporarily unavailable.
        </p>
        <div className="pt-2">
          <ElegantButton to="/">Back to Home</ElegantButton>
        </div>
      </div>
    </section>
  );
}
