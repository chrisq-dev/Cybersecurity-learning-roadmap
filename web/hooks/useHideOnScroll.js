"use client";

import { useCallback, useEffect, useRef, useState } from 'react';

export function useHideOnScroll(threshold = 96) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  const reveal = useCallback(() => setHidden(false), []);

  useEffect(() => {
    lastY.current = window.scrollY;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function update() {
      frame = 0;

      if (motionQuery.matches) {
        setHidden(false);
        return;
      }

      const y = Math.max(window.scrollY, 0);
      const delta = y - lastY.current;

      if (Math.abs(delta) < 4) return;

      if (y < threshold) setHidden(false);
      else setHidden(delta > 0);

      lastY.current = y;
    }

    function onScroll() {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    }

    function onMotionChange() {
      if (motionQuery.matches) setHidden(false);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', onMotionChange);
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', onMotionChange);
      }
    };
  }, [threshold]);

  return { hidden, reveal };
}
