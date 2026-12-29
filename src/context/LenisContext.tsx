import React, { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { useMotionPrefs } from './MotionPrefsContext';

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

export const LenisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const { reduce } = useMotionPrefs();

  useEffect(() => {
    if (reduce) {
      setLenis(null);
      return;
    }

    const lenisInstance = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
      syncTouch: false,
      autoRaf: true,
      infinite: false,
    });

    setLenis(lenisInstance);

    return () => {
      lenisInstance.destroy();
      setLenis(null);
    };
  }, [reduce]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
};
