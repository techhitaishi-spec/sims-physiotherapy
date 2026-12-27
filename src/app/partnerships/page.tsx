import type { Metadata } from "next";
import { Knee } from "@/components/Bones";
import { NextStep, PageHero } from "@/components/ui";
import { partners } from "@/data/pages";

export const metadata: Metadata = { title: "Partnerships", description: "MoUs and partnerships of SIMS College of Physiotherapy with NOI Group Australia, SINE IIT Bombay, UCHVAS, Lifespark and more.", alternates: { canonical: "/partnerships" } };

export default function Partnerships() {
  return (
    <>
      <PageHero title="Good work travels" stretch="further together" lead="Our MoUs give students courses, postings and technology that no single college could offer alone." drawing={<Knee />} />
      <section className="allies">{partners.map((p, i) => (
        <article key={p.name}><div className="wrap"><p className="allies-what" data-reveal="left">{p.what}</p><h2 data-reveal={i % 2 ? "right" : "left"}>{p.name}</h2><p data-reveal="right">{p.text}</p></div></article>
      ))}</section>
      <NextStep title="Work with us" text="Hospitals, companies and universities are welcome to write to the college." />
    </>
  );
}
