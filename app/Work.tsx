"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import manifest from "./work-manifest.json";

const STORIES = [
  { key: "weddings", name: "Weddings", note: "Candid, traditional, albums" },
  { key: "prewedding", name: "Pre-wedding", note: "Sunsets, lights, locations" },
  { key: "maternity", name: "Maternity", note: "Soft light, quiet moments" },
  { key: "kids", name: "Baby and kids", note: "Patient hands, real smiles" },
  { key: "portraits", name: "Portraits", note: "Studio and fashion" },
  { key: "family", name: "Family", note: "Framed for the wall" },
] as const;

type Key = (typeof STORIES)[number]["key"];
const IMAGES = manifest as Record<Key, { src: string; w: number; h: number }[]>;
const CLOSE_MS = 220;
const GUTTER = 16;

// A rail of story cards. Opening one raises a sheet that grows from the card
// you touched and shrinks back into it, so the spatial relationship is clear.
export default function Work() {
  const rail = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const [pos, setPos] = useState(1);

  const nudge = (dir: 1 | -1) => {
    const r = rail.current;
    const card = r?.querySelector<HTMLElement>(".card");
    r?.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + GUTTER), behavior: "smooth" });
  };

  const show = (i: number, e: MouseEvent<HTMLElement>) => {
    const d = sheet.current;
    if (!d) return;
    const from = e.currentTarget.getBoundingClientRect();
    setOpen(i);
    setPos(1);
    d.classList.remove("closing");
    d.showModal();
    const box = d.getBoundingClientRect();
    d.style.transformOrigin = `${from.left + from.width / 2 - box.left}px ${from.top + from.height / 2 - box.top}px`;
    if (strip.current) strip.current.scrollLeft = 0;
  };

  const hide = () => {
    const d = sheet.current;
    if (!d || !d.open) return;
    d.classList.add("closing");
    window.setTimeout(() => d.close(), CLOSE_MS);
  };

  const track = () => {
    const s = strip.current;
    if (!s) return;
    let best = 0;
    let bestGap = Infinity;
    Array.from(s.children).forEach((k, i) => {
      const gap = Math.abs((k as HTMLElement).offsetLeft - s.offsetLeft - s.scrollLeft);
      if (gap < bestGap) {
        bestGap = gap;
        best = i;
      }
    });
    setPos(best + 1);
  };

  const story = STORIES[open];
  const shots = IMAGES[story.key];

  return (
    <>
      <div className="rail" ref={rail}>
        {STORIES.map((s, i) => (
          <button
            key={s.key}
            type="button"
            className="card"
            aria-haspopup="dialog"
            aria-label={`${s.name}. Open the photographs.`}
            onClick={(e) => show(i, e)}
          >
            <Image src={IMAGES[s.key][0].src} alt="" fill sizes="(max-width: 760px) 78vw, 30vw" style={{ objectFit: "cover", objectPosition: "50% 20%" }} />
            <span className="card-title">{s.name}</span>
            <span className="card-note">{s.note}</span>
            <span className="card-plus" aria-hidden="true">+</span>
          </button>
        ))}
      </div>
      <div className="rail-nav">
        <button type="button" className="round" aria-label="Previous stories" onClick={() => nudge(-1)}>‹</button>
        <button type="button" className="round" aria-label="Next stories" onClick={() => nudge(1)}>›</button>
      </div>

      <dialog
        ref={sheet}
        className="sheet"
        aria-labelledby="sheet-title"
        onClick={(e) => e.target === e.currentTarget && hide()}
        onCancel={(e) => {
          e.preventDefault();
          hide();
        }}
      >
        <div className="sheet-head">
          <h3 id="sheet-title">{story.name}</h3>
          <button type="button" className="round" aria-label="Close" onClick={hide}>×</button>
        </div>
        <div className="sheet-strip" ref={strip} onScroll={track} tabIndex={0} aria-label={`${story.name} photographs`}>
          {shots.map((im, k) => (
            <Image key={im.src} src={im.src} width={im.w} height={im.h} alt={`${story.name} photography by The Tushar Studio, Ghatkopar Mumbai, photo ${k + 1}`} sizes="80vw" />
          ))}
        </div>
        <p className="sheet-count" aria-live="polite">{pos} of {shots.length}</p>
      </dialog>
    </>
  );
}
