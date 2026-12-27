"use client";
import { useCallback, useState, type CSSProperties } from "react";
import { eventCats, eventDate, events, type EventCat } from "@/data/events";
import { Icon } from "./Icon";
import { Viewer } from "./Viewer";

const PAGE = 12;
const sides = ["left", "bottom", "right"];

export function EventBoard() {
  const [cat, setCat] = useState<EventCat | "all">("all");
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState<string | null>(null);
  const list = cat === "all" ? events : events.filter((e) => e.cat === cat);
  const shown = events.find((e) => e.id === open);
  const close = useCallback(() => setOpen(null), []);
  return (
    <>
      <div className="tabs" role="group" aria-label="Filter events">{[{ id: "all" as const, label: "All events" }, ...eventCats].map((c) => <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => { setCat(c.id); setLimit(PAGE); }}>{c.label}</button>)}</div>
      <div className="board" key={cat}>{list.slice(0, limit).map((e, i) => (
        <button key={e.id} type="button" data-reveal={sides[i % 3]} style={{ "--d": `${(i % 3) * 80}ms` } as CSSProperties} onClick={() => setOpen(e.id)}>
          <span className="board-photo"><img src={`/events/${e.id}/1-s.webp`} width={e.photos[0][0]} height={e.photos[0][1]} alt="" loading="lazy" decoding="async" /></span>
          <b>{e.title}</b><small>{[eventDate(e), `${e.photos.length} photos`].filter(Boolean).join(", ")}</small>
        </button>
      ))}</div>
      {limit < list.length && <div className="center"><button type="button" className="btn btn-dark" onClick={() => setLimit((n) => n + PAGE)}>Show more events<Icon name="plus" size={18} /></button></div>}
      <Viewer title={shown?.title} views={shown ? shown.photos.map(([w, h], i) => ({ src: `/events/${shown.id}/${i + 1}.webp`, w, h, alt: `${shown.title}, photo ${i + 1}` })) : []} start={shown ? 0 : null} onClose={close} />
    </>
  );
}
