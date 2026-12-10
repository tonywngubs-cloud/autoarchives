import { useEffect, useRef, useState, useCallback } from 'react';

interface UseScrollRevealOptions {
  threshold?: number | number[];
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
    delay = 0,
  } = options;

  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const setRef = useCallback((node: HTMLElement | null) => {
    elementRef.current = node;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    if (!node) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            setTimeout(() => setIsVisible(true), delay);
          } else {
            setIsVisible(true);
          }
          if (triggerOnce && observerRef.current) {
            observerRef.current.unobserve(node);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observerRef.current.observe(node);
  }, [threshold, rootMargin, triggerOnce, delay]);

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return { ref: setRef, isVisible };
}

/**
 * Hook for staggered children reveal - applies to a container
 * Children get sequential delays based on their index
 */
export function useStaggeredReveal(
  childCount: number,
  options: UseScrollRevealOptions & { staggerDelay?: number } = {}
) {
  const { staggerDelay = 80, ...revealOptions } = options;
  const [visibleIndices, setVisibleIndices] = useState<Set<number>>(new Set());
  const elementRef = useRef<HTMLElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const setRef = useCallback((node: HTMLElement | null) => {
    elementRef.current = node;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    if (!node) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Stagger the children
          for (let i = 0; i < childCount; i++) {
            setTimeout(() => {
              setVisibleIndices(prev => new Set([...prev, i]));
            }, i * staggerDelay);
          }
          if (revealOptions.triggerOnce !== false && observerRef.current) {
            observerRef.current.unobserve(node);
          }
        } else if (revealOptions.triggerOnce === false) {
          setVisibleIndices(new Set());
        }
      },
      { threshold: revealOptions.threshold ?? 0.1, rootMargin: revealOptions.rootMargin ?? '0px 0px -50px 0px' }
    );

    observerRef.current.observe(node);
  }, [childCount, staggerDelay, revealOptions.threshold, revealOptions.rootMargin, revealOptions.triggerOnce]);

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return { ref: setRef, visibleIndices };
}