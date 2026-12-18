import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ModalProvider } from './context/ModalContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';
import VideoLightbox from './components/VideoLightbox';
import ImageLightbox from './components/ImageLightbox';

import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const HistoryPage = lazy(() => import('./pages/HistoryPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const MenuPage = lazy(() => import('./pages/MenuPage'));
const ReservationPage = lazy(() => import('./pages/ReservationPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function PageLoader() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#1C1B19] gap-4 pt-20">
      <div className="w-10 h-10 rounded-full border-2 border-[#DBA543]/25 border-t-[#DBA543] animate-spin" />
      <span className="text-xs uppercase tracking-[0.25em] text-[#DBA543] font-semibold">
        Mountain
      </span>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <ModalProvider>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#1C1B19] text-white">
            <Header />
            <main className="flex-1">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Video-Only Home */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/home-slider" element={<Navigate to="/" replace />} />
                  <Route path="/home-image" element={<Navigate to="/" replace />} />

                  {/* Core Top-Level Pages */}
                  <Route path="/about-us" element={<AboutPage />} />
                  <Route path="/chefs" element={<Navigate to="/about-us#chefs" replace />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/testimonials" element={<Navigate to="/services#testimonials" replace />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/history" element={<HistoryPage />} />
                  <Route path="/pricing" element={<PricingPage />} />

                  {/* Menu (Full List of All Categories & 20 Indian Dishes) */}
                  <Route path="/menu" element={<MenuPage title="Our Menu" layout="list" />} />
                  <Route path="/menu-tabs" element={<Navigate to="/menu" replace />} />
                  <Route path="/menu-tabs-2" element={<Navigate to="/menu" replace />} />
                  <Route path="/menu-list" element={<Navigate to="/menu" replace />} />
                  <Route path="/menu-list-2" element={<Navigate to="/menu" replace />} />
                  <Route path="/menu-tabs-wc" element={<Navigate to="/menu" replace />} />
                  <Route path="/menu-tabs-wc-2" element={<Navigate to="/menu" replace />} />
                  <Route path="/menu-list-wc" element={<Navigate to="/menu" replace />} />
                  <Route path="/menu-list-wc-2" element={<Navigate to="/menu" replace />} />

                  {/* Reservations */}
                  <Route path="/reservation-booking-calendar" element={<ReservationPage variant="calendar" />} />
                  <Route path="/reservation-mf" element={<ReservationPage variant="metform" />} />
                  <Route path="/reservation-opentable" element={<ReservationPage variant="opentable" />} />

                  {/* Blog, Contact & Dish Detail */}
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/blog/:slug" element={<BlogPostPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/product/:slug" element={<ProductPage />} />

                  {/* 404 */}
                  <Route path="/404" element={<NotFoundPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <ReservationModal />
            <VideoLightbox />
            <ImageLightbox />
          </div>
        </ModalProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
