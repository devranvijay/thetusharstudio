"use client";

import { useEffect } from "react";

const SMOOTH = 0.14; // fraction of the remaining distance covered per frame: critically damped feel
const EPSILON = 0.0005;

interface Tracked {
  el: HTMLElement;
  kind: "scale" | "parallax";
  speed: number;
  now: number;
  to: number;
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

// Adds .js, reveals [data-r] once, and drives scroll-linked motion:
// [data-scroll-scale] grows into place, [data-parallax] drifts. Both chase their
// target each frame instead of jumping, so fast flicks stay smooth.
export default function Motion() {
  useEffect(() => {
    document.documentElement.classList.add("js");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-r]").forEach((el) => io.observe(el));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();

    const items: Tracked[] = [
      ...Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-scale]")).map(
        (el): Tracked => ({ el, kind: "scale", speed: 0, now: 0.88, to: 0.88 }),
      ),
      ...Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]")).map(
        (el): Tracked => ({ el, kind: "parallax", speed: Number(el.dataset.parallax) || 40, now: 0, to: 0 }),
      ),
    ];

    const aim = () => {
      const vh = window.innerHeight;
      for (const t of items) {
        const r = t.el.getBoundingClientRect();
        t.to =
          t.kind === "scale"
            ? 0.88 + 0.12 * easeOut(clamp((vh - r.top) / (vh * 0.8), 0, 1))
            : ((r.top + r.height / 2 - vh / 2) / vh) * -t.speed;
      }
    };

    let raf = 0;
    const apply = (t: Tracked) => {
      t.el.style.transform = t.kind === "scale" ? `scale(${t.now})` : `translate3d(0, ${t.now}px, 0)`;
    };
    const step = () => {
      let moving = false;
      for (const t of items) {
        t.now += (t.to - t.now) * SMOOTH;
        if (Math.abs(t.to - t.now) > EPSILON * (t.kind === "scale" ? 1 : 100)) moving = true;
        else t.now = t.to;
        apply(t);
      }
      raf = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      aim();
      if (!raf) raf = requestAnimationFrame(step);
    };

    aim();
    for (const t of items) {
      t.now = t.to;
      apply(t);
    }
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
