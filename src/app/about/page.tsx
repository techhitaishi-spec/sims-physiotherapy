import type { Metadata } from "next";
import { Lit, NextStep, PageHero, Shot, Stretch } from "@/components/ui";
import { leaders } from "@/data/site";

export const metadata: Metadata = { title: "About the college", description: "The story of Andhra Pradesh's first physiotherapy college, established in Guntur in 1996.", alternates: { canonical: "/about" } };

const areas = ["Bones, joints and muscles", "Brain and nerves", "Heart and lungs", "Sports injuries", "Children's development", "Older adults", "Women's health", "Mental health and lifestyle"];

export default function About() {
  return (
    <>
      <PageHero title="First in the state," stretch="since 1996" lead="A modest beginning in Guntur became the college that carried physiotherapy education forward in Andhra Pradesh." photo="campus/garden-corridor" focus="50% 30%" />
      <section className="sec"><div className="wrap duo">
        <div className="duo-text">
          <h2 data-reveal="left">Three decades of <Stretch>teaching care</Stretch></h2>
          <p data-reveal="left">SIMS College of Physiotherapy is affiliated to Dr. NTR University of Health Sciences, Vijayawada. It is known for its academics, and for the support each student gets at every level.</p>
          <p data-reveal="left">Teaching here goes beyond the syllabus. The aim is to send out skilled physiotherapists who are also responsible citizens, ready for the pressures of real clinical work.</p>
        </div>
        <Shot slug="teaching/lecture-with-questions" sizes="(max-width: 899px) 100vw, 55vw" from="wipe-left" />
      </div></section>

      <section className="sec sec-green"><div className="wrap">
        <Lit text="Think global, act local. Set a benchmark for physiotherapy education, build partnerships across borders, and bring out the best in every single student." />
        <div className="pair">
          <div data-reveal="left"><h3>Our vision</h3><p>To be a centre of excellence and a global benchmark in physiotherapy education, bringing out the best in each student.</p></div>
          <div data-reveal="right"><h3>Our mission</h3><p>To work with universities in India and overseas on student exchange, evidence-based practice and learning across healthcare systems.</p></div>
        </div>
      </div></section>

      <section className="sec"><div className="wrap duo is-flipped">
        <Shot slug="teaching/practical-at-the-couch" sizes="(max-width: 899px) 100vw, 55vw" from="wipe-right" />
        <div className="duo-text">
          <h2 data-reveal="right">Why choose <Stretch>physiotherapy?</Stretch></h2>
          <p data-reveal="right">Physiotherapists help people recover in intensive care, in clinics and at home. They treat, they screen communities, and they help people stay well.</p>
          <ul className="areas">{areas.map((a, i) => <li key={a} data-reveal="right" style={{ "--d": `${i * 45}ms` } as React.CSSProperties}>{a}</li>)}</ul>
        </div>
      </div></section>

      <section className="sec sec-cream"><div className="wrap">
        <h2 data-reveal="left">Why <Stretch>SIMS?</Stretch></h2>
        <ol className="reasons">
          <li data-reveal="left"><b>Patients from year two</b><span>Clinical training starts early, in our own OPD and at partner hospitals.</span></li>
          <li data-reveal="right"><b>Faculty who keep learning</b><span>Regular Faculty Development Programmes, including research writing sessions with AIIMS Mangalagiri.</span></li>
          <li data-reveal="left"><b>Labs built to the guidelines</b><span>Advanced laboratories that follow NCAHP guidelines.</span></li>
          <li data-reveal="right"><b>Links beyond Guntur</b><span>Member institute of CPD UK, with a collaboration with IIT Bombay and a worldwide alumni network.</span></li>
        </ol>
      </div></section>

      <section className="sec sec-espresso founder"><div className="wrap founder-in">
        <Shot slug="people/founder" sizes="(max-width: 899px) 80vw, 30vw" from="wipe-bottom" drift={0} />
        <div>
          <blockquote data-reveal="right">&ldquo;A man who thinks of a week raises grass. A man who thinks of a year plants trees. A man who thinks of generations establishes educational institutions.&rdquo;</blockquote>
          <h2 data-reveal="right">Late Ln. B.R. Prasad, founder</h2>
          <p data-reveal="right">He began as an ITI diesel mechanic, then founded Indian ITI and Asian ITI. He went on to start the SIMS nursing institute and grew it into a group of colleges in pharmacy, physiotherapy, nursing, education and life sciences. An active Lions Club leader, he believed that educating people is the truest foundation for a developed nation.</p>
          <dl className="names" data-reveal="right">{leaders.map((l) => <div key={l.name}><dt>{l.name}</dt><dd>{l.role}</dd></div>)}</dl>
        </div>
      </div></section>
      <NextStep title="Meet us in person" text="Walk through the clinic, the labs and the classrooms with someone from the college." />
    </>
  );
}
