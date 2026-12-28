"use client";

import { useEffect } from "react";

const FOLLOW = 0.08; // how much of the gap to the pointer the spotlight closes per frame

// Moves the gold spotlight in the hero background toward the pointer, easing as it goes.
// It writes CSS variables on the .hero element, so React never re-renders.
export default function HeroFx() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    const canFollow =
      window.matchMedia("(hover: hover)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hero || !canFollow) return;

    const box = hero.getBoundingClientRect();
    const p = { x: box.width / 2, y: box.height * 0.38, tx: box.width / 2, ty: box.height * 0.38 };
    let raf = 0;

    const draw = () => {
      p.x += (p.tx - p.x) * FOLLOW;
      p.y += (p.ty - p.y) * FOLLOW;
      hero.style.setProperty("--mx", `${p.x}px`);
      hero.style.setProperty("--my", `${p.y}px`);
      raf = Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 0.5 ? requestAnimationFrame(draw) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      p.tx = e.clientX - r.left;
      p.ty = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(draw);
    };

    hero.addEventListener("pointermove", move);
    return () => {
      hero.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
