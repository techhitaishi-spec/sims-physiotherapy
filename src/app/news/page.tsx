import type { Metadata } from "next";
import { Treadmill } from "@/components/Bones";
import { EventBoard } from "@/components/EventBoard";
import { PageHero } from "@/components/ui";
import { events } from "@/data/events";

export const metadata: Metadata = { title: "News and events", description: "Camps, workshops, celebrations and academic events at SIMS College of Physiotherapy.", alternates: { canonical: "/news" } };

export default function News() {
  return (
    <>
      <PageHero title="Camps, classes and" stretch="celebrations" lead={`${events.length} events from college life. Open any one to see its photos.`} drawing={<Treadmill />} />
      <section className="sec sec-first"><div className="wrap"><EventBoard /></div></section>
    </>
  );
}
