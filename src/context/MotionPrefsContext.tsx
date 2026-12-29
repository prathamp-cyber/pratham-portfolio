import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const MOTION_REDUCE_KEY = 'motion-reduce';

type ReduceSetter = (value: boolean | null | ((prev: boolean) => boolean | null)) => void;

interface MotionPrefsContextType {
  reduce: boolean;
  finePointer: boolean;
  setReduce: ReduceSetter;
}

const MotionPrefsContext = createContext<MotionPrefsContextType>({
  reduce: false,
  finePointer: true,
  setReduce: () => {},
});

export const useMotionPrefs = () => useContext(MotionPrefsContext);

function readStoredReduce(): boolean | null {
  try {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(MOTION_REDUCE_KEY);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
    return null;
  } catch {
    return null;
  }
}

function readMediaMatch(query: string, fallback: boolean): boolean {
  try {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return fallback;
    }
    return window.matchMedia(query).matches;
  } catch {
    return fallback;
  }
}

export const MotionPrefsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [systemReduce, setSystemReduce] = useState<boolean>(() =>
    readMediaMatch('(prefers-reduced-motion: reduce)', false)
  );
  const [storedOverride, setStoredOverride] = useState<boolean | null>(() => readStoredReduce());
  const [finePointer, setFinePointer] = useState<boolean>(() =>
    readMediaMatch('(hover: hover) and (pointer: fine)', true)
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    setSystemReduce(reduceQuery.matches);
    setFinePointer(pointerQuery.matches);

    const onReduceChange = (e: MediaQueryListEvent) => setSystemReduce(e.matches);
    const onPointerChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);

    reduceQuery.addEventListener('change', onReduceChange);
    pointerQuery.addEventListener('change', onPointerChange);

    return () => {
      reduceQuery.removeEventListener('change', onReduceChange);
      pointerQuery.removeEventListener('change', onPointerChange);
    };
  }, []);

  const reduce = systemReduce || storedOverride === true;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (reduce) {
      document.documentElement.setAttribute('data-reduce-motion', 'true');
    } else {
      document.documentElement.removeAttribute('data-reduce-motion');
    }
  }, [reduce]);

  const setReduce = useCallback<ReduceSetter>(
    (value) => {
      setStoredOverride((prevOverride) => {
        const currentEffective = systemReduce || prevOverride === true;
        const next = typeof value === 'function' ? value(currentEffective) : value;
        try {
          if (next === null) {
            window.localStorage.removeItem(MOTION_REDUCE_KEY);
          } else {
            window.localStorage.setItem(MOTION_REDUCE_KEY, next ? 'true' : 'false');
          }
        } catch {
          // Ignore storage errors (private mode / restricted storage)
        }
        return next;
      });
    },
    [systemReduce]
  );

  return (
    <MotionPrefsContext.Provider value={{ reduce, finePointer, setReduce }}>
      {children}
    </MotionPrefsContext.Provider>
  );
};
