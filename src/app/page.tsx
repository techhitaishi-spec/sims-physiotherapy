import Link from "next/link";
import { GaitWalk } from "@/components/Bones";
import { HomeHero } from "@/components/HomeHero";
import { Icon } from "@/components/Icon";
import { LabPicker } from "@/components/LabPicker";
import { Photo } from "@/components/Photo";
import { Button, delay, Lit, Shot, Stretch } from "@/components/ui";
import { eventDate, getEvent } from "@/data/events";
import { countries, leaders, recruiters } from "@/data/site";

const shots = [
  { name: "Gait training", slug: "clinic/gait-trainer", focus: "50% 30%" },
  { name: "Children's therapy", slug: "children/play-therapy", focus: "62% 40%" },
  { name: "Practical classes", slug: "teaching/bedside-demonstration", focus: "50% 40%" },
  { name: "Knee recovery", slug: "clinic/knee-therapy", focus: "40% 30%" },
];
const clinic = [
  { slug: "clinic/first-consultation", title: "Listen", text: "Every visit starts with a conversation and an assessment.", wide: true },
  { slug: "clinic/reading-a-scan", title: "Read", text: "Students learn to connect a scan with what the patient feels." },
  { slug: "clinic/nerve-stimulation", title: "Treat", text: "Electrotherapy wakes up muscles that have stopped responding." },
  { slug: "clinic/shoulder-pulley", title: "Lift", text: "Pulleys bring back shoulder movement, a little further each day." },
  { slug: "children/reaching-for-toys", title: "Play", text: "In the Child Development Centre, therapy looks like a game." },
  { slug: "clinic/balance-at-the-bars", title: "Balance", text: "The parallel bars are where first steps return." },
];
const news = ["world-yoga-day-2025", "graduation-ceremony-2024", "cygnus-2025-cultural-fest"].map(getEvent);
const lead = getEvent("graduation-day-2026");

export default function Home() {
  return (
    <>
      <HomeHero shots={shots.map((s, i) => ({ name: s.name, photo: <Photo slug={s.slug} sizes="100vw" priority={i === 0} focus={s.focus} /> }))}>
        <p>Andhra Pradesh&rsquo;s first physiotherapy college, in Guntur since 1996.</p>
        <div className="row"><Button href="/programs/bpt">See the programs</Button><Button href="/clinical-training" tone="line">Inside the clinic</Button></div>
      </HomeHero>

      <section className="story"><div className="wrap story-in">
        <Lit text="In 1996 SIMS opened the first physiotherapy college in Andhra Pradesh. Three decades later, our students still learn with their hands, beside real patients, from their second year." />
        <dl className="facts">
          <div data-reveal="right"><dt><b data-count="50">50</b>+</dt><dd>patients a day in our own outpatient department</dd></div>
          <div data-reveal="right" style={delay(90)}><dt><b data-count="30">30</b> years</dt><dd>of physiotherapy teaching in Guntur</dd></div>
          <div data-reveal="right" style={delay(180)}><dt><b data-count="4">4</b> specialities</dt><dd>in the state&rsquo;s first MPT program</dd></div>
        </dl>
      </div></section>

      <section className="steps"><div className="wrap">
        <div className="head"><h2 data-reveal="left">We study <Stretch>every step</Stretch></h2><p data-reveal="right">Bones, joints and muscles, one movement at a time. Keep scrolling and watch a full walking cycle.</p></div>
        <GaitWalk />
      </div></section>

      <section className="split" aria-label="Programs">
        <Link className="split-side" href="/programs/bpt" data-reveal="wipe-right"><div className="split-in">
          <Photo slug="teaching/students-taking-notes" sizes="(max-width: 899px) 100vw, 62vw" focus="45% 40%" />
          <div className="split-text"><h2>BPT</h2><p>Bachelor of Physiotherapy</p><ul><li>5 years, with a full year of internship</li><li>After 10+2 with Bi.PC</li></ul><span className="more">About the BPT<Icon name="arrow" size={20} /></span></div>
        </div></Link>
        <Link className="split-side" href="/programs/mpt" data-reveal="wipe-left"><div className="split-in">
          <Photo slug="clinic/hip-and-knee-exercise" sizes="(max-width: 899px) 100vw, 62vw" focus="50% 30%" />
          <div className="split-text"><h2>MPT</h2><p>Master of Physiotherapy</p><ul><li>2 years, in one of four specialities</li><li>After a BPT with at least 55%</li></ul><span className="more">About the MPT<Icon name="arrow" size={20} /></span></div>
        </div></Link>
      </section>

      <section className="track" data-track aria-labelledby="clinic-title"><div className="track-view">
        <div className="track-row" data-row>
          <div className="track-head"><h2 id="clinic-title">A day in <Stretch>the clinic</Stretch></h2><p>Students work beside patients in our own OPD and Child Development Centre, and at partner hospitals in Guntur.</p><Button href="/clinical-training" tone="line">Clinical training</Button></div>
          {clinic.map((c) => <figure key={c.slug} className={c.wide ? "is-wide" : ""}><div><Photo slug={c.slug} sizes={c.wide ? "(max-width: 899px) 86vw, 60vw" : "(max-width: 899px) 72vw, 30vw"} /></div><figcaption><b>{c.title}</b>{c.text}</figcaption></figure>)}
        </div>
        <div className="track-line" aria-hidden="true" />
      </div></section>

      <section className="labs"><div className="wrap">
        <div className="head"><h2 data-reveal="left">Equipment that <Stretch>moves people</Stretch></h2><p data-reveal="right">Learn on the machines that patients use here every day.</p></div>
        <LabPicker items={[
          { name: "Body support treadmill", text: "Holds a patient's weight safely while they relearn to walk.", photo: <Photo slug="clinic/body-support-treadmill" sizes="(max-width: 899px) 100vw, 55vw" focus="50% 45%" /> },
          { name: "Electrotherapy bays", text: "Separate cubicles for TENS, ultrasound and interferential therapy.", photo: <Photo slug="labs/electrotherapy-bays" sizes="(max-width: 899px) 100vw, 55vw" /> },
          { name: "Exercise therapy hall", text: "Couches, bikes and pulleys for strength and mobility work.", photo: <Photo slug="labs/exercise-therapy-hall" sizes="(max-width: 899px) 100vw, 55vw" /> },
          { name: "Swiss ball wall", text: "Balls and rolls for balance, core and posture training.", photo: <Photo slug="labs/swiss-ball-wall" sizes="(max-width: 899px) 100vw, 55vw" /> },
          { name: "Traction table", text: "Gentle, targeted traction for the neck and lower back.", photo: <Photo slug="labs/traction-table" sizes="(max-width: 899px) 100vw, 55vw" focus="50% 60%" /> },
          { name: "Child Development Centre", text: "A padded hall with a ball park, walkers and balance boards.", photo: <Photo slug="children/child-development-centre" sizes="(max-width: 899px) 100vw, 55vw" /> },
        ]} />
        <div className="labs-more" data-reveal="bottom"><Button href="/infrastructure" tone="dark">All labs and facilities</Button></div>
      </div></section>

      <section className="world" data-scrub aria-labelledby="world-title">
        <div className="wrap world-head"><h2 id="world-title" data-reveal="left">Where our <Stretch>graduates go</Stretch></h2>
          <div data-reveal="right"><p>In the past five years, about <strong>150 graduates</strong> joined hospitals and clinics in India, and about <strong>100</strong> went abroad for a master&rsquo;s degree or clinical work.</p><Button href="/placements" tone="line">Placements and careers</Button></div></div>
        <p className="world-row">{countries.map((c) => <span key={c}>{c}</span>)}</p>
        <p className="world-row is-back">{recruiters.map((c) => <span key={c}>{c}</span>)}</p>
      </section>

      <section className="lead"><div className="wrap">
        <h2 data-reveal="left">The people who <Stretch>lead us</Stretch></h2>
        <div className="lead-grid">
          {leaders.map((l, i) => (
            <article key={l.slug} className={i ? "is-wide" : ""}>
              <Shot slug={l.slug} sizes={i ? "(max-width: 899px) 100vw, 60vw" : "(max-width: 899px) 100vw, 36vw"} from={i ? "wipe-left" : "wipe-bottom"} drift={0.03} focus={i ? "45% 40%" : "50% 20%"} />
              <div data-reveal={i ? "right" : "left"} style={delay(150)}><h3>{l.name}</h3><p className="role">{l.role}</p><p>{l.text}</p></div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="fresh"><div className="wrap">
        <div className="head"><h2 data-reveal="left">On <Stretch>campus</Stretch></h2><div data-reveal="right"><Button href="/news" tone="dark">All news and events</Button></div></div>
        <div className="fresh-grid">
          <Link className="fresh-lead" href="/news" data-reveal="wipe-right"><div className="fresh-in"><img src={`/events/${lead.id}/1.webp`} width={lead.photos[0][0]} height={lead.photos[0][1]} alt="Leaders and faculty on stage at Graduation Day 2026" loading="lazy" /><span><b>{lead.title}</b><small>{eventDate(lead)}</small></span></div></Link>
          <ul>{news.map((e, i) => <li key={e.id} data-reveal="right" style={delay(i * 100)}><Link href="/news"><img src={`/events/${e.id}/1-s.webp`} width={e.photos[0][0]} height={e.photos[0][1]} alt="" loading="lazy" /><span><b>{e.title}</b><small>{eventDate(e)}</small></span><Icon name="arrow" size={22} /></Link></li>)}</ul>
        </div>
      </div></section>

      <section className="join">
        <div className="join-photo"><div data-parallax="-0.08"><Photo slug="campus/br-prasad-block" sizes="100vw" focus="50% 20%" /></div></div>
        <div className="join-band"><div className="wrap join-in">
          <h2 data-reveal="left">Come and <Stretch>see it</Stretch></h2>
          <div data-reveal="right"><p>Check your eligibility, ask us anything, or walk through the labs with us in Guntur.</p><div className="row"><Button href="/admissions">Check eligibility</Button><Button href="/contact" tone="line" icon="pin">Plan a visit</Button></div></div>
        </div></div>
      </section>
    </>
  );
}
