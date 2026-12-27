"use client";
import { useState, type CSSProperties, type ReactNode } from "react";

/** Equipment list: pointing at or tapping a name wipes its photo into the frame. */
export function LabPicker({ items }: { items: { name: string; text: string; photo: ReactNode }[] }) {
  const [now, setNow] = useState(0);
  const [before, setBefore] = useState(0);
  const pick = (i: number) => { if (i !== now) { setBefore(now); setNow(i); } };
  return (
    <div className="picker">
      <div className="picker-view" data-reveal="wipe-right"><div className="picker-in">{items.map((it, i) => <div key={it.name} data-now={i === now || undefined} data-before={(i === before && i !== now) || undefined} aria-hidden={i !== now}>{it.photo}</div>)}</div></div>
      <ul>{items.map((it, i) => (
        <li key={it.name} data-reveal="right" style={{ "--d": `${i * 60}ms` } as CSSProperties}>
          <button type="button" aria-pressed={i === now} onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)} onFocus={() => pick(i)} onClick={() => pick(i)}><b>{it.name}</b><span><small>{it.text}</small></span></button>
        </li>
      ))}</ul>
    </div>
  );
}
