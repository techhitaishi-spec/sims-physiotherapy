import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icon";
import { Button, PageHero, Stretch } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Call, write to or visit SIMS College of Physiotherapy at Mangaldas Nagar on the Guntur–Vijayawada Highway.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <>
      <PageHero title="Come by," stretch="or call" lead="We are on the Guntur–Vijayawada Highway at Mangaldas Nagar." photo="campus/courtyard" focus="50% 40%"><Button href={site.directions} icon="pin">Get directions</Button></PageHero>
      <section className="sec"><div className="wrap ask">
        <div>
          <h2 data-reveal="left">Talk to <Stretch>the college</Stretch></h2>
          <dl className="reach">
            <div data-reveal="left"><dt>Phone</dt><dd>{site.phones.map((p) => <a key={p.href} href={p.href}>{p.label}</a>)}</dd></div>
            <div data-reveal="left"><dt>Email</dt><dd>{site.emails.map((e) => <a key={e} href={`mailto:${e}`}>{e}</a>)}</dd></div>
            <div data-reveal="left"><dt>Address</dt><dd>{site.address}<a href={site.directions} target="_blank" rel="noreferrer">Open in Google Maps<Icon name="out" size={18} /></a></dd></div>
          </dl>
        </div>
        <div className="on-paper" data-reveal="right"><EnquiryForm kind="contact" /></div>
      </div></section>
      <section className="map" aria-label="Map"><iframe src={site.map} title="Map showing SIMS College of Physiotherapy in Guntur" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></section>
    </>
  );
}
