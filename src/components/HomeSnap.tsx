"use client";

import { useEffect, useRef, type ReactNode } from "react";

const COMMIT = 28;
const DURATION = 320;

function glide(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function HomeSnap({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let animating = false;
    let acc = 0;
    let accTimer = 0;
    let token = 0;
    let frame = 0;
    let travel = 0;
    let lockUntil = 0;
    let touchX = 0;
    let touchY = 0;

    const footer = el.querySelector("footer");
    const syncFooter = () => {
      if (!footer) return;
      el.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    };
    syncFooter();
    const footerObserver = new ResizeObserver(syncFooter);
    if (footer) footerObserver.observe(footer);

    const screens = () =>
      [...el.querySelectorAll<HTMLElement>("[data-snap]")];

    const nearest = () => {
      const list = screens();
      const y = el.scrollTop;
      let best = 0;
      let dist = Infinity;
      list.forEach((node, i) => {
        const d = Math.abs(node.offsetTop - y);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      return { list, best };
    };

    const track = el.querySelector<HTMLElement>(".home-snap-track");

    const commitVisual = () => {
      if (!track) return;
      const shift = new DOMMatrix(getComputedStyle(track).transform).m42;
      if (!shift) return;
      track.style.transform = "";
      el.scrollTop -= shift;
    };

    const go = (index: number) => {
      const { list } = nearest();
      const target = list[index];
      if (!target || !track) return;
      commitVisual();
      const top = target.offsetTop;
      const from = el.scrollTop;
      if (Math.abs(from - top) < 2) return;
      const my = ++token;
      const distance = top - from;
      animating = true;
      travel = distance;
      acc = 0;
      if (reduce) {
        el.scrollTop = top;
        animating = false;
        travel = 0;
        lockUntil = performance.now() + 200;
        return;
      }
      track.style.willChange = "transform";
      document.documentElement.setAttribute("data-snap-glide", "");
      const start = performance.now();
      const tick = (now: number) => {
        if (my !== token) return;
        const t = Math.min(1, (now - start) / DURATION);
        const y = from + distance * glide(t);
        track.style.transform = `translate3d(0, ${-(y - from)}px, 0)`;
        if (t < 1) {
          frame = requestAnimationFrame(tick);
          return;
        }
        el.scrollTop = top;
        track.style.transform = "";
        track.style.willChange = "";
        document.documentElement.removeAttribute("data-snap-glide");
        animating = false;
        travel = 0;
        lockUntil = performance.now() + 220;
      };
      frame = requestAnimationFrame(tick);
    };

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (animating || performance.now() < lockUntil) {
        event.preventDefault();
        return;
      }
      const { list, best } = nearest();
      const dir = event.deltaY > 0 ? 1 : -1;
      const next = best + dir;
      if (next < 0 || next >= list.length) {
        event.preventDefault();
        return;
      }
      if (dir > 0 && best === 0) {
        const bottom = list[0].offsetTop + list[0].offsetHeight - el.clientHeight;
        if (el.scrollTop < bottom - 2) {
          event.preventDefault();
          const room = bottom - el.scrollTop;
          if (event.deltaY < room) {
            el.scrollTop += event.deltaY;
            return;
          }
          go(next);
          return;
        }
      }
      if (dir < 0 && best === 0 && el.scrollTop > 2) {
        event.preventDefault();
        el.scrollTop = Math.max(0, el.scrollTop + event.deltaY);
        return;
      }
      event.preventDefault();
      acc += event.deltaY;
      window.clearTimeout(accTimer);
      accTimer = window.setTimeout(() => {
        acc = 0;
      }, 180);
      if (Math.abs(acc) < COMMIT) return;
      go(next);
    };

    const onTouchStart = (event: TouchEvent) => {
      touchX = event.touches[0].clientX;
      touchY = event.touches[0].clientY;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (animating || performance.now() < lockUntil) {
        event.preventDefault();
        return;
      }
      const dy = touchY - event.touches[0].clientY;
      const dx = touchX - event.touches[0].clientX;
      if (Math.abs(dy) < 8 || Math.abs(dy) < Math.abs(dx)) return;
      const { list, best } = nearest();
      const next = best + (dy > 0 ? 1 : -1);
      if (next < 0 || next >= list.length) {
        event.preventDefault();
        return;
      }
      if (dy > 0 && best === 0) {
        const bottom = list[0].offsetTop + list[0].offsetHeight - el.clientHeight;
        if (el.scrollTop < bottom - 2) return;
      }
      if (dy < 0 && best === 0 && el.scrollTop > 2) return;
      event.preventDefault();
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (animating || performance.now() < lockUntil) return;
      const dy = touchY - event.changedTouches[0].clientY;
      const dx = touchX - event.changedTouches[0].clientX;
      if (Math.abs(dy) < COMMIT || Math.abs(dy) < Math.abs(dx)) return;
      const { list, best } = nearest();
      const next = best + (dy > 0 ? 1 : -1);
      if (next < 0 || next >= list.length) return;
      if (dy > 0 && best === 0) {
        const bottom = list[0].offsetTop + list[0].offsetHeight - el.clientHeight;
        if (el.scrollTop < bottom - 2) return;
      }
      if (dy < 0 && best === 0 && el.scrollTop > 2) return;
      go(next);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select, a, button")
      ) {
        return;
      }
      const down = event.key === "ArrowDown" || event.key === "PageDown";
      const up = event.key === "ArrowUp" || event.key === "PageUp";
      if (!down && !up) return;
      const { list, best } = nearest();
      const next = best + (down ? 1 : -1);
      if (next < 0 || next >= list.length) return;
      event.preventDefault();
      go(next);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(accTimer);
      cancelAnimationFrame(frame);
      footerObserver.disconnect();
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
      token += 1;
      document.documentElement.removeAttribute("data-snap-glide");
      track?.style.removeProperty("transform");
      track?.style.removeProperty("will-change");
    };
  }, []);

  return (
    <div ref={ref} className="home-snap">
      <div className="home-snap-track">{children}</div>
    </div>
  );
}
