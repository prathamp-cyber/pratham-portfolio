import { useState, useEffect, useRef } from 'react';
import { useLenis } from '../context/LenisContext';

export function useHeaderVisibility(isMenuOpen: boolean) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = (currentScroll: number) => {
      const delta = currentScroll - lastScrollY.current;
      const isScrollPastTop = currentScroll > 80;
      const threshold = typeof window !== 'undefined' && window.innerWidth < 1024 ? 8 : 4;

      setScrolled(isScrollPastTop);

      if (isMenuOpen) {
        setHidden(false);
        lastScrollY.current = currentScroll;
        return;
      }

      if (currentScroll <= 80) {
        setHidden(false);
      } else if (delta > threshold && currentScroll > 120) {
        setHidden(true);
      } else if (delta < -threshold) {
        setHidden(false);
      }

      lastScrollY.current = currentScroll;
    };

    if (lenis) {
      const onLenisScroll = (e: { scroll: number }) => {
        handleScroll(e.scroll);
      };
      lenis.on('scroll', onLenisScroll);
      return () => {
        lenis.off('scroll', onLenisScroll);
      };
    } else {
      const onWindowScroll = () => {
        handleScroll(window.scrollY);
      };
      window.addEventListener('scroll', onWindowScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onWindowScroll);
      };
    }
  }, [lenis, isMenuOpen]);

  return { hidden: isMenuOpen ? false : hidden, scrolled };
}
