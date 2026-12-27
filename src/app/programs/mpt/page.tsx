import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Tracks } from "@/components/Tracks";
import { Button, delay, NextStep, PageHero, Shot, Stretch } from "@/components/ui";
import { mpt } from "@/data/programs";

export const metadata: Metadata = { title: "Master of Physiotherapy (MPT)", description: "The first MPT program in Andhra Pradesh: two years in Orthopaedics, Neurology, Cardiovascular & Pulmonary Sciences or Sports Medicine.", alternates: { canonical: "/programs/mpt" } };

export default function Mpt() {
  return (
    <>
      <PageHero title="Master of" stretch="Physiotherapy" lead={mpt.intro} photo="teaching/assessment-practice" focus="55% 45%"><Button href="/admissions#enquiry">Enquire about the MPT</Button></PageHero>
      <section className="sheet"><div className="wrap"><dl>
        <div data-reveal="left"><dt>Length</dt><dd>{mpt.years}</dd></div><div data-reveal="top"><dt>Mode</dt><dd>{mpt.split}</dd></div><div data-reveal="right"><dt>You need</dt><dd>{mpt.eligibility}</dd></div>
      </dl></div></section>
      <section className="sec"><div className="wrap">
        <h2 data-reveal="left">Choose your <Stretch>speciality</Stretch></h2>
        <div data-reveal="bottom"><Tracks items={mpt.tracks.map((t) => ({ ...t, photo: <Photo slug={t.photo} sizes="(max-width: 899px) 100vw, 52vw" focus={t.id === "sports" ? "50% 30%" : "50% 40%"} /> }))} /></div>
        <p className="fine" data-reveal="left">Emerging specialities: {mpt.emerging.join(", ")}. Please contact the college for availability.</p>
      </div></section>
      <section className="sec sec-espresso"><div className="wrap duo">
        <div className="duo-text"><h2 data-reveal="left">More than <Stretch>a thesis</Stretch></h2>
          <ul className="ticks">{mpt.included.map((t, i) => <li key={t} data-reveal="left" style={delay(i * 70)}><Icon name="check" size={22} />{t}</li>)}</ul></div>
        <Shot slug="teaching/touch-screen" sizes="(max-width: 899px) 100vw, 55vw" from="wipe-left" />
      </div></section>
      <NextStep title="Thinking about the MPT?" text="Tell us your BPT percentage and the speciality you want. The college will confirm the next step." />
    </>
  );
}
