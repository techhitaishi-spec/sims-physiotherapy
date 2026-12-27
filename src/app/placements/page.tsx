import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { delay, PageHero, Stretch } from "@/components/ui";
import { pathways, voices } from "@/data/pages";
import { countries, recruiters } from "@/data/site";

export const metadata: Metadata = { title: "Placements and careers", description: "Where SIMS physiotherapy graduates work and study: recruiters, countries and ten career pathways.", alternates: { canonical: "/placements" } };

export default function Placements() {
  return (
    <>
      <PageHero title="A career that" stretch="goes places" lead="The Career Development Centre helps students choose a path, prepare for it and apply, in India or abroad." photo="campus/conversation-outdoors" focus="50% 35%" />
      <section className="sec sec-espresso count is-two"><div className="wrap"><dl>
        <div data-reveal="left"><dt>About <b data-count="150">150</b></dt><dd>graduates employed in the past five years</dd></div>
        <div data-reveal="right"><dt>About <b data-count="100">100</b></dt><dd>admitted to master&rsquo;s programs around the world</dd></div>
      </dl></div></section>
      <section className="sec"><div className="wrap pair-lists">
        <div><h2 data-reveal="left">Who <Stretch>recruits</Stretch></h2><ul className="big-lines">{recruiters.map((r) => <li key={r} data-reveal="left">{r}</li>)}</ul></div>
        <div><h2 data-reveal="right">Where <Stretch>they go</Stretch></h2><ul className="big-lines">{countries.map((c) => <li key={c} data-reveal="right">{c}</li>)}</ul></div>
      </div></section>
      <section className="sec sec-green"><div className="wrap">
        <h2 data-reveal="left">Ten ways to <Stretch>use your degree</Stretch></h2>
        <ul className="ways">{pathways.map((p, i) => <li key={p.name} data-reveal={i % 2 ? "right" : "left"} style={delay((i % 2) * 70)}><b>{p.name}</b><span>{p.text}</span></li>)}</ul>
      </div></section>
      <section className="sec sec-cream"><div className="wrap">
        <h2 data-reveal="left">In their <Stretch>words</Stretch></h2>
        <div className="voices">{voices.map((v, i) => <figure key={v.name} data-reveal={(["left", "bottom", "right"] as const)[i]}><blockquote>&ldquo;{v.quote}&rdquo;</blockquote><figcaption><b>{v.name}</b>{v.who}</figcaption></figure>)}</div>
      </div></section>
      <section className="sec" id="register"><div className="wrap ask">
        <div data-reveal="left"><h2>Career <Stretch>help desk</Stretch></h2><p>Graduates and final-year students can share their details with the Career Development Centre.</p></div>
        <div className="on-paper" data-reveal="right"><EnquiryForm kind="career" /></div>
      </div></section>
    </>
  );
}
