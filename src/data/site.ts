export const site = {
  name: "SIMS College of Physiotherapy",
  group: "SIMS Group of Institutions",
  groupUrl: "https://www.simscollege.ac.in/",
  phones: [
    { label: "+91 95814 64444", href: "tel:+919581464444" },
    { label: "+91 98495 03803", href: "tel:+919849503803" },
    { label: "+91 97016 66633", href: "tel:+919701666633" },
  ],
  email: "physiotherapy@simscollege.ac.in",
  emails: ["physiotherapy@simscollege.ac.in", "info@simscollege.ac.in"],
  address: "Guntur – Vijayawada Highway, Mangaldas Nagar, Guntur, Andhra Pradesh 522509",
  directions: "https://www.google.com/maps/search/?api=1&query=SIMS+College+of+Physiotherapy+Guntur",
  map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3829.2665908290937!2d80.46112827514096!3d16.309317084405528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a0aafafa0f5bd%3A0xe3838232d225b37d!2sSims%20College%20Of%20Physiotherapy!5e0!3m2!1sen!2sin",
};

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export type NavLink = { href: string; label: string; note: string; photo: string };
export type NavItem = { label: string; href: string; children?: NavLink[] };

export const nav: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Academics", href: "/programs/bpt", children: [
      { href: "/programs/bpt", label: "Bachelor of Physiotherapy", note: "BPT, 5 years", photo: "teaching/record-books" },
      { href: "/programs/mpt", label: "Master of Physiotherapy", note: "MPT, 2 years, four specialities", photo: "teaching/leg-raise-demonstration" },
      { href: "/research", label: "Research and workshops", note: "CPD, CMEs and study areas", photo: "teaching/drawing-on-screen" },
      { href: "/results", label: "Results and NIRF", note: "University distinctions and disclosures", photo: "teaching/written-session" },
      { href: "/partnerships", label: "Partnerships", note: "MoUs in India and abroad", photo: "campus/corridor-walk" },
    ],
  },
  { label: "Admissions", href: "/admissions" },
  {
    label: "Infrastructure", href: "/infrastructure", children: [
      { href: "/infrastructure", label: "Labs and facilities", note: "Six working spaces", photo: "labs/exercise-wall" },
      { href: "/clinical-training", label: "Clinical training", note: "Hospitals, OPD and child care", photo: "clinic/walking-practice" },
      { href: "/gallery", label: "Photo gallery", note: "Clinic, labs, classes and campus", photo: "teaching/learning-in-a-circle" },
    ],
  },
  {
    label: "Student Corner", href: "/placements", children: [
      { href: "/placements", label: "Placements and careers", note: "Recruiters, countries and pathways", photo: "teaching/class-discussion" },
      { href: "/news", label: "News and events", note: "Camps, workshops and campus life", photo: "teaching/group-practical" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const leaders = [
  { slug: "people/secretary", name: "Dr. B. Siva Sireesha", role: "Secretary & Correspondent, SIMS Institutions", text: "Leads institutional growth, national outreach and shared work across the SIMS campuses." },
  { slug: "people/principal", name: "Dr. Christie Kiran Gotru (PT)", role: "Principal, SIMS College of Physiotherapy", text: "Champions preventive care, an evidence-based clinical curriculum, faculty development and academic partnerships abroad." },
];

export const recruiters = ["Apollo Hospitals", "Yashoda Hospitals", "Srikara Hospitals", "Manipal Hospitals", "Citizens Hospitals", "V-Care Clinics", "Talwalkars", "UCHVAS Transitional Care"];
export const countries = ["United States", "Canada", "United Kingdom", "Australia", "Europe", "Dubai", "Abu Dhabi", "Oman", "Singapore", "Malaysia"];
export const hospitals = ["Government General Hospital, Guntur", "Ramesh Multi Speciality & Super Speciality Hospital, Guntur", "KIMS Srikara Super Speciality Hospital, Guntur"];
