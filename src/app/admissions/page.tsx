import type { Metadata } from "next";
import { Eligibility } from "@/components/Eligibility";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icon";
import { PageHero, Shot, Stretch } from "@/components/ui";
import { faqs } from "@/data/programs";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Admissions", description: "Check your eligibility for BPT and MPT at SIMS College of Physiotherapy, Guntur, and send an admission enquiry.", alternates: { canonical: "/admissions" } };

export default function Admissions() {
  return (
    <>
      <PageHero title="Start your" stretch="admission" lead="Admissions follow the eligibility norms of Dr. NTR University of Health Sciences. Check yours here in a few seconds." photo="teaching/hall-from-the-back" focus="50% 60%" />
      <section className="sec"><div className="wrap duo">
        <div className="duo-text"><h2 data-reveal="left">Can I <Stretch>apply?</Stretch></h2><div data-reveal="left"><Eligibility /></div></div>
        <Shot slug="teaching/smiling-in-class" sizes="(max-width: 899px) 100vw, 45vw" from="wipe-left" className="is-tall" />
      </div></section>
      <section className="sec sec-green" id="enquiry"><div className="wrap ask">
        <div data-reveal="left"><h2>Send an <Stretch>enquiry</Stretch></h2><p>Ask about seats, fees, dates or a campus visit. You can also call the college directly.</p>
          <ul className="calls">{site.phones.map((p) => <li key={p.href}><a href={p.href}><Icon name="phone" size={20} />{p.label}</a></li>)}<li><a href={`mailto:${site.email}`}><Icon name="mail" size={20} />{site.email}</a></li></ul></div>
        <div data-reveal="right"><EnquiryForm kind="admission" /></div>
      </div></section>
      <section className="sec"><div className="wrap faq">
        <h2 data-reveal="left">Common <Stretch>questions</Stretch></h2>
        <div>{faqs.map((f) => <details key={f.q} name="faq" data-reveal="right"><summary>{f.q}<Icon name="plus" size={22} /></summary><p>{f.a}</p></details>)}</div>
      </div></section>
    </>
  );
}
