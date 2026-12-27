import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { Button, delay, NextStep, PageHero, Stretch } from "@/components/ui";
import { distinctions, nirf } from "@/data/pages";

export const metadata: Metadata = { title: "Results and NIRF", description: "University distinctions and NIRF disclosures of SIMS College of Physiotherapy.", alternates: { canonical: "/results" } };

export default function Results() {
  return (
    <>
      <PageHero title="Results, on" stretch="the record" lead="University distinctions and NIRF disclosures, published by the college." photo="teaching/written-work" focus="40% 35%" />
      <section className="sec"><div className="wrap">
        <h2 data-reveal="left">University <Stretch>distinctions</Stretch></h2>
        <ul className="files">{distinctions.map((d, i) => <li key={d.year} data-reveal={i % 2 ? "right" : "left"}><a href={d.url} target="_blank" rel="noreferrer"><b>{d.year}</b><span>Distinctions list, PDF</span><Icon name="file" size={26} /></a></li>)}</ul>
      </div></section>
      <section className="sec sec-espresso"><div className="wrap duo">
        <div className="duo-text"><h2 data-reveal="left">NIRF <Stretch>disclosures</Stretch></h2><p data-reveal="left">The college reports to the National Institutional Ranking Framework.</p><div className="row" data-reveal="left"><Button href={nirf.pdf} icon="file">Open the report</Button><Button href={nirf.drive} tone="line" icon="out">Open on Drive</Button></div></div>
        <ul className="ticks">{nirf.topics.map((t, i) => <li key={t} data-reveal="right" style={delay(i * 60)}><Icon name="check" size={22} />{t}</li>)}</ul>
      </div></section>
      <NextStep title="Need another document?" text="Ask the college office and they will help you find it." />
    </>
  );
}
