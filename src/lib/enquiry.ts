export type EnquiryKind = "admission" | "contact" | "career";
export type Enquiry = { kind: EnquiryKind; name: string; phone: string; email: string; topic: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const topics: Record<EnquiryKind, string[]> = {
  admission: ["BPT", "MPT Orthopaedics", "MPT Neurology", "MPT Cardiovascular & Pulmonary Sciences", "MPT Sports Medicine", "Not sure yet, please advise"],
  contact: ["Admissions", "Outpatient physiotherapy", "Campus visit", "Something else"],
  career: ["BPT", "MPT", "Final-year student", "Other qualification"],
};
export const topicLabel: Record<EnquiryKind, string> = { admission: "Program", contact: "What is this about?", career: "Highest qualification" };

/** The same rules run in the browser and on the server. */
export function validate(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (e.name.trim().length < 2) errors.name = "Enter your full name";
  else if (e.name.length > 100) errors.name = "Use 100 characters or fewer";
  const digits = e.phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) errors.phone = "Enter a 10-digit mobile number";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim()) || e.email.length > 200) errors.email = "Enter a valid email address, such as name@example.com";
  if (!topics[e.kind].includes(e.topic)) errors.topic = { admission: "Choose a program", contact: "Choose a subject", career: "Choose your qualification" }[e.kind];
  if (e.kind !== "admission" && e.message.trim().length < 10) errors.message = e.kind === "career" ? "Add a line about your skills and experience" : "Write at least 10 characters so we can help";
  if (e.message.length > 2000) errors.message = "Use 2,000 characters or fewer";
  return errors;
}

export const asText = (e: Enquiry) =>
  `Name: ${e.name.trim()}\nPhone: ${e.phone.trim()}\nEmail: ${e.email.trim()}\n${e.kind === "contact" ? "Subject" : topicLabel[e.kind]}: ${e.topic}\n\n${e.message.trim() || "(no message)"}`;
