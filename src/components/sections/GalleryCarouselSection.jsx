import { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GALLERY_CAROUSEL } from '../../data/siteData';
import { useModal } from '../../context/ModalContext';
import { SectionHeading } from '../GoldStar';

export default function GalleryCarouselSection() {
  const [index, setIndex] = useState(0);
  const { openLightbox } = useModal();

  const total = GALLERY_CAROUSEL.length;
  const visible = [
    GALLERY_CAROUSEL[(index - 1 + total) % total],
    GALLERY_CAROUSEL[index],
    GALLERY_CAROUSEL[(index + 1) % total],
  ];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="py-20 md:py-28 bg-[#141312]/50 border-t border-white/10 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <SectionHeading
            eyebrow="Our Memories"
            title="Photo Gallery"
            className="mb-3"
          />
          <p className="text-sm text-white/75 leading-relaxed">
            Step inside Mountain’s warm candlelit dining salon, glowing brass bar,
            and vibrant culinary presentations.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {visible.map((item, pos) => {
              const isCenter = pos === 1;
              const actualIndex = GALLERY_CAROUSEL.findIndex((g) => g.id === item.id);
              return (
                <button
                  key={`${item.id}-${pos}`}
                  type="button"
                  onClick={() => openLightbox(GALLERY_CAROUSEL, actualIndex)}
                  className={`group relative overflow-hidden border border-white/15 text-left cursor-pointer ${
                    isCenter
                      ? 'md:col-span-6 h-[320px] sm:h-[440px] shadow-2xl'
                      : 'hidden md:block md:col-span-3 h-[340px] opacity-70 hover:opacity-100 transition-opacity'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                    <span className="w-12 h-12 rounded-full bg-[#DBA543] text-black flex items-center justify-center">
                      <ZoomIn className="w-5 h-5" />
                    </span>
                    <span className="font-serif text-lg text-white">{item.title}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#1C1B19]/90 border border-[#DBA543]/50 flex items-center justify-center text-white hover:bg-[#DBA543] hover:text-black transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#1C1B19]/90 border border-[#DBA543]/50 flex items-center justify-center text-white hover:bg-[#DBA543] hover:text-black transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
