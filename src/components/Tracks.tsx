"use client";
import { useState, type ReactNode } from "react";

/** Speciality panels: the chosen one opens wide and the others narrow to make room. */
export function Tracks({ items }: { items: { id: string; name: string; text: string; photo: ReactNode }[] }) {
  const [now, setNow] = useState(0);
  return (
    <div className="tracks">{items.map((t, i) => (
      <button key={t.id} type="button" aria-expanded={i === now} data-now={i === now || undefined} onClick={() => setNow(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setNow(i)} onFocus={() => setNow(i)}>
        {t.photo}<span className="tracks-text"><b>{t.name}</b><span><small>{t.text}</small></span></span>
      </button>
    ))}</div>
  );
}
