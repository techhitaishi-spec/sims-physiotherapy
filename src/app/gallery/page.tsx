import type { Metadata } from "next";
import { Knee } from "@/components/Bones";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/ui";
import { photoGroups, photos } from "@/data/photos";

export const metadata: Metadata = { title: "Photo gallery", description: "Real photos of the clinic, children's therapy, labs, classes and campus at SIMS College of Physiotherapy.", alternates: { canonical: "/gallery" } };

export default function GalleryPage() {
  return (
    <>
      <PageHero title="See us" stretch="at work" lead="Real patients, students and rooms, photographed on campus." drawing={<Knee />} />
      <section className="sec sec-first"><div className="wrap"><Gallery photos={photos.filter((p) => p.cat)} groups={photoGroups} /></div></section>
    </>
  );
}
