import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { Button, delay, NextStep, PageHero, Shot } from "@/components/ui";
import { facilities } from "@/data/facilities";

export const metadata: Metadata = { title: "Labs and facilities", description: "Exercise therapy, electrotherapy, the Child Development Centre, outpatient department, anatomy and physiology labs and library at SIMS, Guntur.", alternates: { canonical: "/infrastructure" } };

export default function Infrastructure() {
  const [first, ...rest] = facilities;
  return (
    <>
      <PageHero title="Rooms where" stretch="movement returns" lead="Every space here is used by students and patients alike. Six of them do most of the work." photo={first.photos[0]} focus="50% 55%">
        <nav className="jump" aria-label="On this page">{facilities.map((f) => <a key={f.id} href={`#${f.id}`}>{f.name}</a>)}</nav>
      </PageHero>
      {[first, ...rest].map((f, i) => {
        const shots = i === 0 ? f.photos.slice(1) : f.photos;
        return (
          <section key={f.id} id={f.id} className={`sec room ${i % 2 ? "is-flipped sec-cream" : ""} ${shots.length === 1 ? "is-single" : ""}`}><div className="wrap room-in">
            <div className="room-text">
              <h2 data-reveal={i % 2 ? "right" : "left"}>{f.name}</h2><p data-reveal={i % 2 ? "right" : "left"}>{f.text}</p>
              <ul className="ticks">{f.points.map((p, n) => <li key={p} data-reveal={i % 2 ? "right" : "left"} style={delay(n * 70)}><Icon name="check" size={22} />{p}</li>)}</ul>
            </div>
            <div className={`room-shots n${shots.length}`}>{shots.map((s, n) => <Shot key={s} slug={s} sizes={n ? "(max-width: 899px) 50vw, 27vw" : "(max-width: 899px) 100vw, 55vw"} from={(["wipe-bottom", "wipe-left", "wipe-right"] as const)[n]} wait={n * 120} />)}</div>
          </div></section>
        );
      })}
      <div className="center after"><Button href="/gallery" tone="dark">See every photo</Button></div>
      <NextStep title="See the labs yourself" text="Come and watch the equipment in use, and ask students what a normal day is like." />
    </>
  );
}
