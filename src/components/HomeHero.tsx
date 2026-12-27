"use client";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "./Icon";

const HOLD = 6000;

/** Full-screen photographs that fade into each other. "Movement" stretches while each photo is on screen. */
export function HomeHero({ shots, children }: { shots: { name: string; photo: ReactNode }[]; children: ReactNode }) {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false); }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setNow((n) => (n + 1) % shots.length), HOLD);
    return () => clearTimeout(timer);
  }, [playing, now, shots.length]);

  return (
    <section className="hero" aria-label="Welcome" style={{ "--hold": `${HOLD}ms` } as CSSProperties}>
      <div className="hero-view">{shots.map((s, i) => <div key={s.name} data-now={i === now || undefined} aria-hidden={i !== now}>{s.photo}</div>)}</div>
      <div className="wrap hero-in">
        <h1><span className="line"><span>Empowering</span></span><span className="line"><span><em key={now} data-playing={playing || undefined}>movement,</em></span></span><span className="line"><span>restoring hope</span></span></h1>
        <div className="hero-copy">{children}</div>
        <div className="hero-steps" data-playing={playing || undefined}>
          {shots.map((s, i) => <button key={s.name} type="button" aria-pressed={i === now} onClick={() => setNow(i)}><i key={i === now ? `on-${now}` : "off"} /><span>{s.name}</span></button>)}
          <button type="button" className="hero-pause" aria-label={playing ? "Pause photos" : "Play photos"} onClick={() => setPlaying((p) => !p)}><Icon name={playing ? "pause" : "play"} size={18} /></button>
        </div>
      </div>
    </section>
  );
}
