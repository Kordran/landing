"use client";

import { useEffect, useRef, type ReactNode } from "react";

const COMMIT = 28;
const DURATION = 320;
const FLICK_MS = 90;
const FLICK_REVERSE = 80;

function glide(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function wheelPixels(event: WheelEvent) {
  if (event.deltaMode === 1) return event.deltaY * 16;
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
  return event.deltaY;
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
    let animDir = 0;
    let animTarget = -1;
    let acc = 0;
    let accTimer = 0;
    let token = 0;
    let frame = 0;
    let lastWheelAt = 0;
    let sameMag = 0;
    let opp = 0;
    let blockedDir = 0;
    let touchX = 0;
    let touchY = 0;
    let lastTouchY = 0;
    let touchOpp = 0;
    let touchTurned = false;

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

    const go = (index: number) => {
      const list = screens();
      const target = list[index];
      if (!target) return;
      const top = target.offsetTop;
      const from = el.scrollTop;
      if (Math.abs(from - top) < 2) {
        if (animating) {
          token += 1;
          cancelAnimationFrame(frame);
          el.scrollTop = top;
          animating = false;
          blockedDir = animDir;
          animDir = 0;
          animTarget = index;
          document.documentElement.removeAttribute("data-snap-glide");
        }
        return;
      }
      blockedDir = 0;
      const my = ++token;
      const distance = top - from;
      animating = true;
      animDir = Math.sign(distance);
      animTarget = index;
      acc = 0;
      opp = 0;
      if (reduce) {
        el.scrollTop = top;
        animating = false;
        return;
      }
      document.documentElement.setAttribute("data-snap-glide", "");
      const start = performance.now();
      const tick = (now: number) => {
        if (my !== token) return;
        const t = Math.min(1, (now - start) / DURATION);
        el.scrollTop = from + distance * glide(t);
        if (t < 1) {
          frame = requestAnimationFrame(tick);
          return;
        }
        el.scrollTop = top;
        document.documentElement.removeAttribute("data-snap-glide");
        animating = false;
      };
      frame = requestAnimationFrame(tick);
    };

    const reverseTo = () => {
      if (animTarget < 0) return;
      go(animDir > 0 ? animTarget - 1 : animTarget + 1);
    };

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      event.preventDefault();
      const dy = wheelPixels(event);
      if (!dy) return;
      const dir = dy > 0 ? 1 : -1;
      const now = performance.now();
      const burst = lastWheelAt !== 0 && now - lastWheelAt < FLICK_MS;
      lastWheelAt = now;
      if (!burst) {
        sameMag = 0;
        opp = 0;
        blockedDir = 0;
      }
      if (burst && blockedDir !== 0 && dir === blockedDir) return;

      if (dir === animDir && (animating || burst)) {
        sameMag = Math.max(Math.abs(dy), sameMag);
        return;
      }

      if (dir === -animDir && animDir !== 0 && (animating || burst)) {
        if (burst) {
          if (Math.abs(dy) >= Math.max(FLICK_REVERSE, sameMag)) reverseTo();
          return;
        }
        opp += dy;
        if (Math.abs(opp) >= COMMIT) reverseTo();
        return;
      }

      sameMag = Math.max(Math.abs(dy), sameMag);

      const { list, best } = nearest();
      if (dir > 0 && best === 0) {
        const limit =
          list[0].offsetTop + list[0].offsetHeight - el.clientHeight;
        if (el.scrollTop < limit - 2) {
          const room = limit - el.scrollTop;
          if (dy < room) {
            el.scrollTop += dy;
            return;
          }
          go(Math.min(best + 1, list.length - 1));
          return;
        }
      }
      if (dir < 0 && best === 0 && el.scrollTop > 2) {
        el.scrollTop = Math.max(0, el.scrollTop + dy);
        return;
      }
      const next = best + dir;
      if (next < 0 || next >= list.length) return;
      acc += dy;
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
      lastTouchY = touchY;
      touchOpp = 0;
      touchTurned = false;
    };

    const onTouchMove = (event: TouchEvent) => {
      const y = event.touches[0].clientY;
      const step = lastTouchY - y;
      lastTouchY = y;
      const dy = touchY - y;
      const dx = touchX - event.touches[0].clientX;
      if (Math.abs(dy) < 8 || Math.abs(dy) < Math.abs(dx)) return;
      const dir = step > 0 ? 1 : -1;

      if (animating && dir === -animDir && step !== 0) {
        touchOpp += step;
        if (Math.abs(touchOpp) >= COMMIT) {
          event.preventDefault();
          touchTurned = true;
          reverseTo();
        }
        return;
      }

      if (animating && dir === animDir) {
        event.preventDefault();
        touchOpp = 0;
        return;
      }

      const { list, best } = nearest();
      const next = best + (dy > 0 ? 1 : -1);
      if (next < 0 || next >= list.length) {
        event.preventDefault();
        return;
      }
      if (dy > 0 && best === 0) {
        const limit =
          list[0].offsetTop + list[0].offsetHeight - el.clientHeight;
        if (el.scrollTop < limit - 2) return;
      }
      if (dy < 0 && best === 0 && el.scrollTop > 2) return;
      event.preventDefault();
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (touchTurned || animating) return;
      const dy = touchY - event.changedTouches[0].clientY;
      const dx = touchX - event.changedTouches[0].clientX;
      if (Math.abs(dy) < COMMIT || Math.abs(dy) < Math.abs(dx)) return;
      const { list, best } = nearest();
      const next = best + (dy > 0 ? 1 : -1);
      if (next < 0 || next >= list.length) return;
      if (dy > 0 && best === 0) {
        const limit =
          list[0].offsetTop + list[0].offsetHeight - el.clientHeight;
        if (el.scrollTop < limit - 2) return;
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
      event.preventDefault();
      if (animating && (down ? 1 : -1) === -animDir) {
        reverseTo();
        return;
      }
      if (animating) return;
      const { list, best } = nearest();
      const next = best + (down ? 1 : -1);
      if (next < 0 || next >= list.length) return;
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
    };
  }, []);

  return (
    <div ref={ref} className="home-snap">
      <div className="home-snap-track">{children}</div>
    </div>
  );
}
