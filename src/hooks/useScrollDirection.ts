import { useState, useEffect, useRef } from 'react';

export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const updateScrollDirection = () => {
      const threshold = typeof window !== 'undefined' && window.innerWidth < 1024 ? 8 : 6;
      const scrollY = window.scrollY;

      if (scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const diff = scrollY - lastScrollY.current;

      if (Math.abs(diff) > threshold) {
        if (scrollY <= 80) {
          setScrollDirection(null);
        } else if (diff > 0) {
          setScrollDirection('down');
        } else {
          setScrollDirection('up');
        }
        lastScrollY.current = scrollY;
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollDirection();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { scrollDirection, isScrolled };
}
