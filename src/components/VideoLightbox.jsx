import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useModal } from '../context/ModalContext';

export default function VideoLightbox() {
  const { videoUrl, closeVideo } = useModal();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') closeVideo();
    };
    if (videoUrl) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [videoUrl, closeVideo]);

  if (!videoUrl) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={closeVideo}
    >
      <div
        className="relative w-full max-w-4xl aspect-video bg-black border border-[#DBA543]/40 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeVideo}
          aria-label="Close video"
          className="absolute -top-11 right-0 w-9 h-9 border border-white/30 flex items-center justify-center text-white hover:border-[#DBA543] hover:text-[#DBA543] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${videoUrl}?autoplay=1`}
          title="Mountain Bar & Restaurant Film"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
