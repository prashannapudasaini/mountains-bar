import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useModal } from '../context/ModalContext';

export default function ImageLightbox() {
  const { lightboxState, setLightboxState, closeLightbox } = useModal();

  useEffect(() => {
    if (!lightboxState) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') {
        setLightboxState((prev) => ({
          ...prev,
          index: (prev.index + 1) % prev.images.length,
        }));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxState((prev) => ({
          ...prev,
          index: (prev.index - 1 + prev.images.length) % prev.images.length,
        }));
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxState, setLightboxState, closeLightbox]);

  if (!lightboxState) return null;
  const current = lightboxState.images[lightboxState.index];
  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4"
      onClick={closeLightbox}
    >
      <button
        type="button"
        onClick={closeLightbox}
        aria-label="Close lightbox"
        className="absolute top-6 right-6 w-10 h-10 border border-white/25 flex items-center justify-center text-white hover:border-[#DBA543] hover:text-[#DBA543] cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {lightboxState.images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxState((prev) => ({
                ...prev,
                index: (prev.index - 1 + prev.images.length) % prev.images.length,
              }));
            }}
            aria-label="Previous image"
            className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-[#1C1B19]/90 border border-[#DBA543]/40 flex items-center justify-center text-white hover:bg-[#DBA543] hover:text-black transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxState((prev) => ({
                ...prev,
                index: (prev.index + 1) % prev.images.length,
              }));
            }}
            aria-label="Next image"
            className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-[#1C1B19]/90 border border-[#DBA543]/40 flex items-center justify-center text-white hover:bg-[#DBA543] hover:text-black transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div
        className="max-w-4xl max-h-[85vh] flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={current.src}
          alt={current.title || ''}
          className="max-h-[76vh] w-auto object-contain border border-white/15"
        />
        {current.title && (
          <p className="font-serif text-lg text-[#DBA543]">
            {current.title} ({lightboxState.index + 1} / {lightboxState.images.length})
          </p>
        )}
      </div>
    </div>
  );
}
