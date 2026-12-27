"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { nav, site } from "@/data/site";
import { Icon } from "./Icon";

/** Full-width bar: clear over the opening photo, solid after scrolling, tucked away while reading down. */
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [peek, setPeek] = useState(0);
  const [drawer, setDrawer] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const active = (href: string) => path === href || path.startsWith(`${href}/`);
  const show = (label: string | null, wait = 0) => { clearTimeout(timer.current); timer.current = setTimeout(() => { setOpen(label); setPeek(0); }, wait); };

  useEffect(() => { setOpen(null); setDrawer(false); }, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setDrawer((was) => { if (was) toggle.current?.focus(); return false; }); } };
    const away = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", key); document.addEventListener("pointerdown", away);
    return () => { clearTimeout(timer.current); document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", away); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    if (drawer) panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  return (
    <>
      <header className="bar" ref={bar} data-solid={open !== null || drawer || undefined} onPointerLeave={(e) => e.pointerType === "mouse" && show(null, 140)}>
        <Link className="brand" href="/" aria-label={`${site.name}, home`}>
          <img src="/sims-crest.webp" width={42} height={56} alt="" />
          <span><b>SIMS</b> College of Physiotherapy</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {nav.map((item) => item.children ? (
            <div key={item.label} onPointerEnter={(e) => e.pointerType === "mouse" && show(item.label, open ? 0 : 60)}>
              <button type="button" data-on={item.children.some((c) => active(c.href)) || undefined} aria-expanded={open === item.label} aria-controls={`menu-${item.label.replace(" ", "-")}`}
                onClick={(e) => { clearTimeout(timer.current); const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse"; setPeek(0); setOpen((now) => (!mouse && now === item.label ? null : item.label)); }}>{item.label}<Icon name="chevron" size={14} /></button>
              <div className="mega" id={`menu-${item.label.replace(" ", "-")}`} data-open={open === item.label || undefined}>
                <ul>{item.children.map((c, i) => (
                  <li key={c.href} style={{ "--i": i } as CSSProperties}><Link href={c.href} aria-current={path === c.href ? "page" : undefined} onPointerEnter={() => setPeek(i)} onFocus={() => setPeek(i)} onClick={() => setOpen(null)}><b>{c.label}</b><small>{c.note}</small></Link></li>
                ))}</ul>
                <div className="mega-photo" aria-hidden="true">{open === item.label && item.children.map((c, i) => <img key={c.href} src={`/images/${c.photo}-1080.webp`} alt="" data-now={i === peek || undefined} />)}</div>
              </div>
            </div>
          ) : (
            <Link key={item.label} href={item.href} data-on={active(item.href) || undefined} aria-current={path === item.href ? "page" : undefined} onPointerEnter={() => show(null)}>{item.label}</Link>
          ))}
        </nav>
        <Link className="bar-cta" href="/admissions#enquiry" onPointerEnter={() => show(null)}><span>Enquire now</span><Icon name="arrow" size={18} /></Link>
        <button ref={toggle} type="button" className="burger" aria-label={drawer ? "Close menu" : "Open menu"} aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer((d) => !d)}><Icon name={drawer ? "close" : "menu"} size={26} /></button>
      </header>
      <div className="drawer" id="drawer" data-open={drawer || undefined} inert={!drawer} ref={panel}>
        <nav aria-label="Mobile">
          {nav.map((item, i) => (
            <div key={item.label} style={{ "--i": i } as CSSProperties}>
              {item.children ? <><p>{item.label}</p><ul>{item.children.map((c) => <li key={c.href}><Link href={c.href} aria-current={path === c.href ? "page" : undefined} onClick={() => setDrawer(false)}>{c.label}</Link></li>)}</ul></>
                : <Link className="drawer-main" href={item.href} aria-current={path === item.href ? "page" : undefined} onClick={() => setDrawer(false)}>{item.label}</Link>}
            </div>
          ))}
        </nav>
        <div className="drawer-foot"><Link className="btn" href="/admissions#enquiry" onClick={() => setDrawer(false)}>Enquire now<Icon name="arrow" size={18} /></Link><a href={site.phones[0].href}><Icon name="phone" size={18} />{site.phones[0].label}</a></div>
      </div>
    </>
  );
}
