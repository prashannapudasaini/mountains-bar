import HeroBanner from '../components/sections/HeroBanner';
import DeliciousSelections from '../components/sections/DeliciousSelections';
import StorySection from '../components/sections/StorySection';
import DeliciousMenuSection from '../components/sections/DeliciousMenuSection';
import CulinaryPhilosophySection from '../components/sections/CulinaryPhilosophySection';
import ServicesSection from '../components/sections/ServicesSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import ReservationSection from '../components/sections/ReservationSection';
import GalleryCarouselSection from '../components/sections/GalleryCarouselSection';
import RecentUpdatesSection from '../components/sections/RecentUpdatesSection';

export default function HomePage({ heroMode = 'video' }) {
  return (
    <>
      <HeroBanner mode={heroMode} />
      <DeliciousSelections />
      <StorySection variant="home" />
      <DeliciousMenuSection layout="tabs" ecommerce={false} />
      <CulinaryPhilosophySection />
      <ServicesSection />
      <TestimonialsSection />
      <ReservationSection />
      <GalleryCarouselSection />
      <RecentUpdatesSection />
    </>
  );
}
