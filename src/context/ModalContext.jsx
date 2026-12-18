import { createContext, useContext, useState } from 'react';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState(null);
  const [lightboxState, setLightboxState] = useState(null); // { images: [], index: 0 }
  const [infoDrawerOpen, setInfoDrawerOpen] = useState(false);

  const openReservation = () => setReservationOpen(true);
  const closeReservation = () => setReservationOpen(false);

  const openVideo = (url) => setVideoUrl(url);
  const closeVideo = () => setVideoUrl(null);

  const openLightbox = (images, index = 0) => setLightboxState({ images, index });
  const closeLightbox = () => setLightboxState(null);

  return (
    <ModalContext.Provider
      value={{
        reservationOpen,
        openReservation,
        closeReservation,
        videoUrl,
        openVideo,
        closeVideo,
        lightboxState,
        setLightboxState,
        openLightbox,
        closeLightbox,
        infoDrawerOpen,
        setInfoDrawerOpen,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used within ModalProvider');
  return ctx;
}
