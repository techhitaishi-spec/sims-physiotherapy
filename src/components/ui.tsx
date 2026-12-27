import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { Photo } from "./Photo";

export type From = "left" | "right" | "top" | "bottom" | "wipe-left" | "wipe-right" | "wipe-top" | "wipe-bottom" | "grow";
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Headline whose key word stretches wide as it arrives, like the range-of-motion work the college teaches. */
export function Stretch({ children }: { children: ReactNode }) { return <em className="stretch">{children}</em>; }

export function Button({ href, children, icon = "arrow", tone }: { href: string; children: ReactNode; icon?: IconName; tone?: "line" | "dark" }) {
  const inside = <>{children}<Icon name={icon} size={18} /></>;
  const cls = `btn${tone ? ` btn-${tone}` : ""}`;
  if (href.startsWith("/")) return <Link className={cls} href={href}>{inside}</Link>;
  return <a className={cls} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{inside}</a>;
}

/** A photo that wipes open from one side, with a slow drift inside its frame. */
export function Shot({ slug, sizes, from = "wipe-left", wait = 0, className = "", focus, drift = 0.06, caption }: { slug: string; sizes: string; from?: From; wait?: number; className?: string; focus?: string; drift?: number; caption?: string }) {
  return (
    <figure className={`shot ${className}`} data-reveal={from} style={delay(wait)}>
      <div className="shot-in"><div className="shot-drift" data-parallax={drift}><Photo slug={slug} sizes={sizes} focus={focus} /></div></div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function PageHero({ title, stretch, after, lead, photo, focus, drawing, children }: { title: string; stretch: string; after?: string; lead: string; photo?: string; drawing?: ReactNode; focus?: string; children?: ReactNode }) {
  return (
    <section className={`top${photo ? "" : " top-plain"}`}>
      {photo && <div className="top-photo"><div data-parallax="-0.12"><Photo slug={photo} sizes="100vw" priority focus={focus} /></div></div>}
      <div className="wrap top-in">
        <h1>{title && <span className="line"><span>{title}</span></span>}<span className="line"><span><em>{stretch}</em></span></span>{after && <span className="line"><span>{after}</span></span>}</h1>
        <div className="top-lead">{drawing && <div className="top-drawing">{drawing}</div>}<p>{lead}</p>{children}</div>
      </div>
    </section>
  );
}

/** Words brighten one after another as the paragraph is scrolled through. */
export function Lit({ text }: { text: string }) {
  const words = text.split(" ");
  return <p className="lit" data-scrub style={{ "--n": words.length } as CSSProperties}>{words.map((w, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{w} </span>)}</p>;
}

export function NextStep({ title, text }: { title: string; text: string }) {
  return (
    <section className="next"><div className="wrap next-in">
      <h2 data-reveal="left">{title}</h2>
      <div data-reveal="right"><p>{text}</p><div className="row"><Button href="/admissions#enquiry">Send an enquiry</Button><Button href="/contact" tone="line" icon="pin">Visit the campus</Button></div></div>
    </div></section>
  );
}
