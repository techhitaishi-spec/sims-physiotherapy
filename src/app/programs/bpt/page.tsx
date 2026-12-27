import type { Metadata } from "next";
import { NextStep, PageHero, Button, delay, Shot, Stretch } from "@/components/ui";
import { bpt } from "@/data/programs";

export const metadata: Metadata = { title: "Bachelor of Physiotherapy (BPT)", description: "The five-year BPT at SIMS, Guntur: four years of study, one year of internship and clinical training from the second year.", alternates: { canonical: "/programs/bpt" } };

export default function Bpt() {
  return (
    <>
      <PageHero title="Bachelor of" stretch="Physiotherapy" lead={bpt.intro} photo="teaching/lecture-rows" focus="50% 45%"><Button href="/admissions#enquiry">Enquire about the BPT</Button></PageHero>
      <section className="sheet"><div className="wrap"><dl>
        <div data-reveal="left"><dt>Length</dt><dd>{bpt.years}</dd></div><div data-reveal="top"><dt>Made up of</dt><dd>{bpt.split}</dd></div><div data-reveal="right"><dt>You need</dt><dd>{bpt.eligibility}</dd></div>
      </dl></div></section>
      <section className="sec"><div className="wrap">
        <h2 data-reveal="left">Five years, <Stretch>step by step</Stretch></h2>
        <ol className="stairs">{bpt.path.map((s, i) => <li key={s.when} data-reveal="bottom" style={delay(i * 110)}><b>{s.when}</b><h3>{s.what}</h3><p>{s.text}</p></li>)}</ol>
      </div></section>
      <section className="sec sec-green"><div className="wrap duo">
        <div className="duo-text"><h2 data-reveal="left">Where you will <Stretch>train</Stretch></h2>
          <ul className="lines">{bpt.postings.map((p, i) => <li key={p.name} data-reveal="left" style={delay(i * 70)}><b>{p.name}</b><span>{p.where}</span></li>)}</ul></div>
        <Shot slug="teaching/writing-notes" sizes="(max-width: 899px) 100vw, 55vw" from="wipe-left" />
      </div></section>
      <section className="sec"><div className="wrap duo is-flipped">
        <Shot slug="teaching/first-year-notes" sizes="(max-width: 899px) 100vw, 55vw" from="wipe-right" />
        <div className="duo-text"><h2 data-reveal="right">Classmates from <Stretch>across India</Stretch></h2><p data-reveal="right">Students from more than 20 states study across the SIMS campuses. You will share classes, camps and festivals with people whose languages and food are new to you.</p><div data-reveal="right"><Button href="/news" tone="dark">See campus life</Button></div></div>
      </div></section>
      <NextStep title="Ready for the BPT?" text="Check your eligibility in one step, or ask the college about seats, fees and dates." />
    </>
  );
}
