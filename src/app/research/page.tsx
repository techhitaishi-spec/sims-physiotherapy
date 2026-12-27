import type { Metadata } from "next";
import { delay, NextStep, PageHero, Shot, Stretch } from "@/components/ui";
import { domains, workshops } from "@/data/pages";

export const metadata: Metadata = { title: "Research and workshops", description: "Research areas, workshops and CMEs at SIMS College of Physiotherapy, Guntur.", alternates: { canonical: "/research" } };

export default function Research() {
  return (
    <>
      <PageHero title="Ask better" stretch="questions" lead="Workshops, conferences and research run alongside the syllabus, so students learn from what is new as well as what is known." photo="teaching/student-answering" focus="55% 40%" />
      <section className="sec"><div className="wrap">
        <h2 data-reveal="left">What we <Stretch>study</Stretch></h2>
        <p className="narrow" data-reveal="left">Students and faculty publish research across ten areas of rehabilitation.</p>
        <ul className="flow">{domains.map((d, i) => <li key={d} data-reveal={i % 2 ? "right" : "left"} style={delay((i % 3) * 60)}>{d}</li>)}</ul>
      </div></section>
      <section className="sec sec-green"><div className="wrap duo">
        <Shot slug="teaching/motor-unit-lecture" sizes="(max-width: 899px) 100vw, 50vw" from="wipe-right" />
        <div className="duo-text"><h2 data-reveal="right">A hall for <Stretch>150 people</Stretch></h2><p data-reveal="right">The conference hall hosts CMEs, paper presentations and seminars with visiting experts from across India.</p></div>
      </div></section>
      <section className="sec"><div className="wrap">
        <h2 data-reveal="left">Workshops <Stretch>and CMEs</Stretch></h2>
        <div className="table" role="region" aria-label="Workshops and CMEs" tabIndex={0}><table><thead><tr><th>Date</th><th>Session</th><th>Led by</th></tr></thead>
          <tbody>{workshops.map((w) => <tr key={w.name} data-reveal="left"><td>{w.date}</td><td>{w.name}</td><td>{w.by}</td></tr>)}</tbody></table></div>
      </div></section>
      <NextStep title="Interested in research?" text="Ask the college about MPT study areas and upcoming workshops." />
    </>
  );
}
