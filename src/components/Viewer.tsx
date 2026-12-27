"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

export type View = { src: string; w: number; h: number; alt: string; blur?: string };

/** Full-screen photo viewer with arrow keys, swipe and close on the backdrop. */
export function Viewer({ views, start, title, onClose }: { views: View[]; start: number | null; title?: string; onClose: () => void }) {
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const move = useCallback((step: number) => setAt((i) => (i + step + views.length) % views.length), [views.length]);
  useEffect(() => {
    const dialog = box.current;
    if (start !== null) { setAt(start); if (!dialog?.open) dialog?.showModal(); } else if (dialog?.open) dialog.close();
  }, [start]);
  useEffect(() => {
    if (start === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [start, move]);
  const now = start === null ? null : views[Math.min(at, views.length - 1)];
  return (
    <dialog className="viewer" ref={box} aria-label={title ?? "Photo viewer"} onClose={onClose} onClick={(e) => e.target === e.currentTarget && box.current?.close()}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) move(d < 0 ? 1 : -1); }}>
      {now && <figure><img key={now.src} src={now.src} width={now.w} height={now.h} alt={now.alt} style={now.blur ? { backgroundImage: `url(${now.blur})` } : undefined} /><figcaption><span>{title ?? now.alt}</span>{views.length > 1 && <small>{at + 1} of {views.length}</small>}</figcaption></figure>}
      <button type="button" className="v-close" aria-label="Close photo" onClick={() => box.current?.close()}><Icon name="close" size={26} /></button>
      {views.length > 1 && <><button type="button" className="v-prev" aria-label="Previous photo" onClick={() => move(-1)}><Icon name="left" size={28} /></button><button type="button" className="v-next" aria-label="Next photo" onClick={() => move(1)}><Icon name="right" size={28} /></button></>}
    </dialog>
  );
}
