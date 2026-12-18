import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { FULL_GALLERY } from '../data/siteData';
import { useModal } from '../context/ModalContext';
import ReservationSection from '../components/sections/ReservationSection';
import RecentUpdatesSection from '../components/sections/RecentUpdatesSection';

const CATEGORIES = ['All', 'Starters', 'Main Dishes', 'Desserts', 'Drinks'];

export default function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const { openLightbox } = useModal();

  const items =
    filter === 'All'
      ? FULL_GALLERY
      : FULL_GALLERY.filter((item) => item.category === filter);

  return (
    <>
      <PageBanner
        title="Photo Gallery"
        image="/assets/dishes/indian-feast-banner.jpg"
        breadcrumbs={[{ label: 'Photo Gallery' }]}
      />

      <section className="py-20 bg-[#1C1B19]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                  filter === cat
                    ? 'bg-[#DBA543] border-[#DBA543] text-black'
                    : 'border-white/20 text-white/80 hover:border-[#DBA543] hover:text-[#DBA543]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightbox(items, idx)}
                className="group relative aspect-[4/3] overflow-hidden border border-white/15 bg-[#141312] text-left cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                  <span className="w-11 h-11 rounded-full bg-[#DBA543] text-black flex items-center justify-center mb-3">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#DBA543] font-bold">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-2xl text-white mt-1">
                    {item.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ReservationSection />
      <RecentUpdatesSection />
    </>
  );
}
