import PageBanner from '../components/PageBanner';
import DeliciousMenuSection from '../components/sections/DeliciousMenuSection';
import ReservationSection from '../components/sections/ReservationSection';
import RecentUpdatesSection from '../components/sections/RecentUpdatesSection';

export default function MenuPage({
  title = 'Our Menu',
  layout = 'list',
  ecommerce = false,
}) {
  return (
    <>
      <PageBanner
        title={title}
        image="/assets/dishes/indian-feast-banner.jpg"
        breadcrumbs={[{ label: title }]}
      />
      <DeliciousMenuSection
        layout={layout}
        ecommerce={ecommerce}
        showViewAll={false}
      />
      <ReservationSection />
      <RecentUpdatesSection />
    </>
  );
}
