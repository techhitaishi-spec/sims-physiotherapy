import type { Metadata } from "next";
import { Treadmill } from "@/components/Bones";
import { Button, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <PageHero title="This page has" stretch="moved on" lead="The address may be old or mistyped. These links will get you back on track." drawing={<Treadmill />}><div className="row"><Button href="/">Go to the home page</Button><Button href="/contact" tone="line">Contact the college</Button></div></PageHero>;
}
