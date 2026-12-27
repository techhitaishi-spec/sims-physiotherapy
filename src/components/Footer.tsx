import Link from "next/link";
import { site } from "@/data/site";
import { SpineLine } from "./Bones";
import { Icon } from "./Icon";

const columns = [
  { title: "The College", links: [["About the College", "/about"], ["Labs and Facilities", "/infrastructure"], ["Clinical Training", "/clinical-training"], ["Partnerships", "/partnerships"]] },
  { title: "Study", links: [["BPT", "/programs/bpt"], ["MPT", "/programs/mpt"], ["Admissions", "/admissions"], ["Research", "/research"], ["Results and NIRF", "/results"]] },
  { title: "Campus", links: [["Placements", "/placements"], ["News and Events", "/news"], ["Photo Gallery", "/gallery"], ["Contact Us", "/contact"]] },
];

/** Same layout as the SIMS College of Nursing footer, with a moving spine in place of its heartbeat. */
export function Footer() {
  return (
    <footer className="foot">
      <SpineLine />
      <div className="wrap foot-in">
        <div className="foot-brand">
          <Link href="/" aria-label={`${site.name}, home`}><img src="/sims-crest.webp" width={58} height={77} alt="" loading="lazy" /><span><b>SIMS</b><small>College of Physiotherapy</small></span></Link>
          <p className="foot-motto">Learn. Heal. Lead.</p>
          <p>Physiotherapy education in Guntur, part of the {site.group}.</p>
          <ul>
            <li><a href={site.phones[0].href}><Icon name="phone" size={17} />{site.phones[0].label}</a></li>
            <li><a href={`mailto:${site.email}`}><Icon name="mail" size={17} />{site.email}</a></li>
            <li><a href={site.directions} target="_blank" rel="noreferrer"><Icon name="pin" size={17} />Mangaldas Nagar, Guntur, Andhra Pradesh, India</a></li>
          </ul>
        </div>
        {columns.map((col) => <nav key={col.title} aria-label={col.title}><h2>{col.title}</h2><ul>{col.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>)}
      </div>
      <p className="foot-mark" aria-hidden="true">SIMS Physiotherapy</p>
      <div className="foot-end"><div className="wrap"><p>© {new Date().getFullYear()} {site.name}, {site.group}</p><a href={site.groupUrl} target="_blank" rel="noreferrer">Visit the SIMS Group website</a></div></div>
    </footer>
  );
}
