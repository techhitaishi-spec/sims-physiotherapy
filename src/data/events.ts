import list from "./events.json";

export type EventCat = "community" | "workshops" | "campus" | "academic";
export type CollegeEvent = { id: string; title: string; cat: EventCat; year: number | null; date?: string; photos: number[][] };

export const events = list as CollegeEvent[];
export const eventCats: { id: EventCat; label: string }[] = [
  { id: "community", label: "Community and health" },
  { id: "workshops", label: "Workshops and CMEs" },
  { id: "campus", label: "Campus life" },
  { id: "academic", label: "Academic and MoUs" },
];
export const getEvent = (id: string) => {
  const event = events.find((e) => e.id === id);
  if (!event) throw new Error(`Unknown event: ${id}`);
  return event;
};
/** Many older events were published without a date, so nothing is shown for them. */
export const eventDate = (e: CollegeEvent) => e.date ?? (e.year ? String(e.year) : "");
