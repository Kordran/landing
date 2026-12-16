"use client";

import { useEffect, useRef, type ReactNode } from "react";

const SETTLE_MS = 50;
const INTENT_PX = 24;

export default function HomeSnap({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const home = ref.current;
    const screen = home?.querySelector<HTMLElement>(".home-screen");
    const footer = screen?.querySelector("footer");
    if (!home || !screen || !footer) return;

    const root = document.documentElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let timer = 0;
    let touching = false;
    let previous = root.scrollTop;
    let pivot = previous;
    let direction = 0;

    // A short viewport can have several screens of copy. Only the space
    // between seeing the entire footer and seeing the port should snap.
    const bounds = () => ({
      start: Math.max(0, screen.offsetHeight - root.clientHeight),
      end: root.scrollHeight - root.clientHeight,
    });

    const stop = () => {
      window.clearTimeout(timer);
      if (!frame) return;
      cancelAnimationFrame(frame);
      frame = 0;
      root.removeAttribute("data-snap-glide");
    };

    const settle = () => {
      if (touching || motion.matches || (window.visualViewport?.scale ?? 1) > 1)
        return;
      const { start, end } = bounds();
      const from = root.scrollTop;
      if (from <= start || from >= end) return;

      const down = direction ? direction > 0 : from > (start + end) / 2;
      const distance = (down ? end : start) - from;
      const duration = 300 * Math.sqrt(Math.abs(distance) / (end - start));
      const began = performance.now();
      root.setAttribute("data-snap-glide", "");

      const tick = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - began) / duration));
        const ease = t * t * (3 - 2 * t);
        root.scrollTop = from + distance * ease;
        // Don't interpret the browser's rounded animation positions as input.
        previous = pivot = root.scrollTop;
        if (t < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          direction = 0;
          stop();
        }
      };
      frame = requestAnimationFrame(tick);
    };

    const schedule = () => {
      stop();
      if (!touching) timer = window.setTimeout(settle, SETTLE_MS);
    };

    const onScroll = () => {
      const y = root.scrollTop;
      if (y === previous) return;
      previous = y;
      const { start, end } = bounds();
      if (y <= start || y >= end) {
        stop();
        direction = 0;
        pivot = y;
        return;
      }
      // Measure travel from the last turning point, not individual wheel
      // events. Small trackpad deltas add up even after a large flick.
      pivot = Math.max(start, Math.min(end, pivot));
      if (Math.abs(y - pivot) >= INTENT_PX) direction = Math.sign(y - pivot);
      if ((y - pivot) * direction > 0) pivot = y;
      schedule();
    };

    const interrupt = () => {
      if (frame) schedule();
    };
    const touch = (event: TouchEvent) => {
      touching = event.touches.length > 0;
      schedule();
    };
    const resize = new ResizeObserver(() => {
      home.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
      schedule();
    });
    resize.observe(footer);
    resize.observe(home);
    resize.observe(screen);

    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    window.addEventListener("scroll", onScroll, options);
    window.addEventListener("wheel", interrupt, options);
    window.addEventListener("touchstart", touch, options);
    window.addEventListener("touchend", touch, options);
    window.addEventListener("touchcancel", touch, options);
    window.addEventListener("keydown", interrupt, options);
    motion.addEventListener("change", interrupt, options);
    return () => {
      stop();
      resize.disconnect();
      listeners.abort();
    };
  }, []);

  return (
    <div ref={ref} className="home-snap">
      {children}
    </div>
  );
}
