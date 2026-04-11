import { useRef, useState, useEffect, useCallback } from 'react';

interface UseInViewOptions {
  readonly threshold?: number;
  readonly triggerOnce?: boolean;
}

export function useInView(
  options: UseInViewOptions = {}
): [React.RefCallback<Element>, boolean] {
  const { threshold = 0.1, triggerOnce = true } = options;
  const [isInView, setIsInView] = useState(false);
  const hasTriggered = useRef(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elementRef = useRef<Element | null>(null);

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  const ref = useCallback(
    (node: Element | null) => {
      // Disconnect previous observer
      observerRef.current?.disconnect();
      elementRef.current = node;

      if (!node) {
        return;
      }

      if (triggerOnce && hasTriggered.current) {
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          const inView = entry.isIntersecting;
          setIsInView(inView);

          if (inView && triggerOnce) {
            hasTriggered.current = true;
            observer.disconnect();
          }
        },
        { threshold }
      );

      observer.observe(node);
      observerRef.current = observer;
    },
    [threshold, triggerOnce]
  );

  return [ref, isInView];
}
