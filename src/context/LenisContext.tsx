import React, { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { useMotionPrefs } from './MotionPrefsContext';

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

export const LenisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const { reduce } = useMotionPrefs();
  const [isBelowDesktop, setIsBelowDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(max-width: 1023px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const desktopQuery = window.matchMedia('(max-width: 1023px)');
    const onChange = (e: MediaQueryListEvent) => setIsBelowDesktop(e.matches);
    setIsBelowDesktop(desktopQuery.matches);
    desktopQuery.addEventListener('change', onChange);
    return () => desktopQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reduce || isBelowDesktop) {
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
  }, [reduce, isBelowDesktop]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
};
