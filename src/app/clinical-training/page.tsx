import type { Metadata } from "next";
import { delay, Lit, NextStep, PageHero, Shot, Stretch } from "@/components/ui";
import { bpt } from "@/data/programs";
import { hospitals } from "@/data/site";

export const metadata: Metadata = { title: "Clinical training", description: "How SIMS physiotherapy students train with patients: our own OPD, the Child Development Centre and partner hospitals in Guntur.", alternates: { canonical: "/clinical-training" } };

export default function Clinical() {
  return (
    <>
      <PageHero title="Learn beside" stretch="real patients" lead="Clinical training starts in the second year, in our own clinics and at hospitals across Guntur." photo="clinic/parallel-bars" focus="50% 25%" />
      <section className="sec sec-espresso count"><div className="wrap"><dl>
        <div data-reveal="left"><dt><b data-count="50">50</b>+</dt><dd>patients a day in the outpatient department</dd></div>
        <div data-reveal="bottom"><dt>4&ndash;6</dt><dd>children a day in the Child Development Centre</dd></div>
        <div data-reveal="right"><dt>2nd</dt><dd>year of the BPT is when patient work begins</dd></div>
      </dl></div></section>
      <section className="sec"><div className="wrap duo">
        <div className="duo-text"><h2 data-reveal="left">Our own <Stretch>clinic</Stretch></h2><p data-reveal="left">People from Guntur come to the college OPD every day for pain, injuries, stroke recovery and more. Students take part in the assessment, plan the treatment with faculty, and see each patient improve over time.</p></div>
        <Shot slug="clinic/talking-through-results" sizes="(max-width: 899px) 100vw, 55vw" from="wipe-left" />
      </div></section>
      <section className="sec sec-cream"><div className="wrap duo is-flipped">
        <Shot slug="children/guided-play" sizes="(max-width: 899px) 100vw, 45vw" from="wipe-right" className="is-tall" />
        <div className="duo-text"><h2 data-reveal="right">Children&rsquo;s <Stretch>therapy</Stretch></h2><p data-reveal="right">In the Child Development Centre, reaching for a ring or crossing a mat is treatment. Students learn patience here, and how to work with the whole family.</p></div>
      </div></section>
      <section className="sec sec-green"><div className="wrap">
        <h2 data-reveal="left">Partner <Stretch>hospitals</Stretch></h2>
        <ul className="big-lines">{hospitals.map((h, i) => <li key={h} data-reveal={i % 2 ? "right" : "left"}>{h}</li>)}</ul>
      </div></section>
      <section className="sec"><div className="wrap duo">
        <div className="duo-text"><h2 data-reveal="left">Beyond the <Stretch>hospital</Stretch></h2>
          <ul className="lines">{bpt.postings.map((p, i) => <li key={p.name} data-reveal="left" style={delay(i * 70)}><b>{p.name}</b><span>{p.where}</span></li>)}</ul></div>
        <Shot slug="campus/community-cleaning-drive" sizes="(max-width: 899px) 100vw, 55vw" from="wipe-left" caption="SIMS students at a community drive in Guntur" />
      </div></section>
      <section className="sec sec-cream"><div className="wrap"><Lit text="More than 21 NSS camps, and over 2,500 people reached through free screening in villages and towns around Guntur." /></div></section>
      <NextStep title="Need physiotherapy?" text="Call the college to ask about the outpatient department and its timings." />
    </>
  );
}
