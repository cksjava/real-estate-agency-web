import React, { createContext, useContext, useMemo, useState } from "react";

type UiRuntime = {
  galleryIndex: number;
  setGalleryIndex: (i: number) => void;

  booking: { open: boolean; propertyId: string | null };
  openBooking: (propertyId: string) => void;
  closeBooking: () => void;

  toast: { open: boolean; message: string };
  showToast: (message: string) => void;
  hideToast: () => void;
};

const Ctx = createContext<UiRuntime | null>(null);

export function UiRuntimeProvider({ children }: { children: React.ReactNode }) {
  const [galleryIndex, setGalleryIndex] = useState(0);

  const [booking, setBooking] = useState<{ open: boolean; propertyId: string | null }>({
    open: false,
    propertyId: null,
  });

  const [toast, setToast] = useState<{ open: boolean; message: string }>({
    open: false,
    message: "",
  });

  const value = useMemo<UiRuntime>(() => {
    return {
      galleryIndex,
      setGalleryIndex: (i) => setGalleryIndex(Math.max(0, i)),

      booking,
      openBooking: (propertyId) => setBooking({ open: true, propertyId }),
      closeBooking: () => setBooking({ open: false, propertyId: null }),

      toast,
      showToast: (message) => {
        setToast({ open: true, message });
        window.setTimeout(() => setToast({ open: false, message: "" }), 3500);
      },
      hideToast: () => setToast({ open: false, message: "" }),
    };
  }, [galleryIndex, booking, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useUiRuntime() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useUiRuntime must be used within UiRuntimeProvider");
  return ctx;
}
