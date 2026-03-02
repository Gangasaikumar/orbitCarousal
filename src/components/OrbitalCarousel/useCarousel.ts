import { useState, useEffect, useCallback, useRef } from "react";

interface UseCarouselProps {
  itemCount: number;
  interval: number;
  stepMs: number;
}

export const useCarousel = ({
  itemCount,
  interval,
  stepMs,
}: UseCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setProgress(0);
    timerRef.current = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((idx) => (idx + 1) % itemCount);
          return 0;
        }
        return prev + (stepMs / interval) * 100;
      });
    }, stepMs);
  }, [itemCount, interval, stepMs]);

  useEffect(() => {
    const startTimeout = setTimeout(startTimer, 100);
    return () => {
      clearTimeout(startTimeout);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const goToIndex = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    startTimer();
  };

  return {
    activeIndex,
    progress,
    goToIndex,
    resetProgress: () => setProgress(0),
  };
};
