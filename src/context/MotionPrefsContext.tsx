import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'motion-reduce';

interface MotionPrefsContextType {
  reduce: boolean;
  finePointer: boolean;
  isMobile: boolean;
  setReduce: (value: boolean | ((prev: boolean) => boolean)) => void;
}

const MotionPrefsContext = createContext<MotionPrefsContextType>({
  reduce: false,
  finePointer: false,
  isMobile: false,
  setReduce: () => {},
});

export const useMotionPrefs = () => useContext(MotionPrefsContext);

function readStoredReduce(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function readMediaMatch(query: string): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(query).matches;
}

export const MotionPrefsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [systemReduce, setSystemReduce] = useState<boolean>(() =>
    readMediaMatch('(prefers-reduced-motion: reduce)')
  );
  const [userReduce, setUserReduce] = useState<boolean>(() =>
    typeof window !== 'undefined' ? readStoredReduce() : false
  );
  const [finePointer, setFinePointer] = useState<boolean>(() =>
    readMediaMatch('(hover: hover) and (pointer: fine)')
  );
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    readMediaMatch('(max-width: 639px)')
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mobileQuery = window.matchMedia('(max-width: 639px)');

    const onReduceChange = (e: MediaQueryListEvent) => setSystemReduce(e.matches);
    const onPointerChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);

    setSystemReduce(reduceQuery.matches);
    setFinePointer(pointerQuery.matches);
    setIsMobile(mobileQuery.matches);

    reduceQuery.addEventListener('change', onReduceChange);
    pointerQuery.addEventListener('change', onPointerChange);
    mobileQuery.addEventListener('change', onMobileChange);

    return () => {
      reduceQuery.removeEventListener('change', onReduceChange);
      pointerQuery.removeEventListener('change', onPointerChange);
      mobileQuery.removeEventListener('change', onMobileChange);
    };
  }, []);

  const reduce = systemReduce || userReduce;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (reduce) {
      document.documentElement.setAttribute('data-motion-reduce', 'true');
    } else {
      document.documentElement.removeAttribute('data-motion-reduce');
    }
  }, [reduce]);

  const setReduce = useCallback((value: boolean | ((prev: boolean) => boolean)) => {
    setUserReduce((prev) => {
      const next = typeof value === 'function' ? value(prev) : value;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors (private browsing / restricted storage)
      }
      return next;
    });
  }, []);

  return (
    <MotionPrefsContext.Provider value={{ reduce, finePointer, isMobile, setReduce }}>
      {children}
    </MotionPrefsContext.Provider>
  );
};
