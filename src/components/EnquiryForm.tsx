"use client";
import { useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { asText, topicLabel, topics, validate, type Enquiry, type EnquiryErrors, type EnquiryKind } from "@/lib/enquiry";
import { Icon } from "./Icon";

const titles: Record<EnquiryKind, string> = { admission: "Admission enquiry", contact: "Website enquiry", career: "Career registration" };
const sendLabel: Record<EnquiryKind, string> = { admission: "Send enquiry", contact: "Send message", career: "Send career details" };
const messageLabel: Record<EnquiryKind, string> = { admission: "Message (optional)", contact: "Message", career: "Experience and clinical skills" };

type State = "idle" | "sending" | "sent" | "offline" | "failed";

export function EnquiryForm({ kind }: { kind: EnquiryKind }) {
  const blank: Enquiry = { kind, name: "", phone: "", email: "", topic: "", message: "" };
  const [data, setData] = useState(blank);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [state, setState] = useState<State>("idle");
  const trap = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);

  const change = (field: keyof Enquiry, value: string) => {
    const next = { ...data, [field]: value };
    setData(next);
    if (errors[field]) setErrors((old) => ({ ...old, [field]: validate(next)[field] }));
  };
  async function submit(event: FormEvent) {
    event.preventDefault();
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setState("sending");
    try {
      const reply = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, website: trap.current?.value ?? "" }) });
      setState(reply.ok ? "sent" : reply.status === 503 ? "offline" : "failed");
    } catch { setState("failed"); }
  }

  if (state === "sent" || state === "offline" || state === "failed") {
    const mail = `mailto:${site.email}?subject=${encodeURIComponent(`${titles[kind]}: ${data.topic}`)}&body=${encodeURIComponent(asText(data))}`;
    return (
      <div className="form form-done" role="status">
        {state === "sent" ? <><h3>Thank you, {data.name.trim()}</h3><p>Your enquiry has been sent to SIMS College of Physiotherapy.</p></> : (
          <><h3>One more step</h3><p>Your details are complete but <strong>have not been sent yet</strong>. {state === "offline" ? "Online delivery is not switched on for this website." : "Something went wrong while sending."} Send them by email instead. Your message is already written.{kind === "career" && " You can attach your resume to the same email."}</p>
            <div className="row"><a className="btn" href={mail}>Send by email<Icon name="mail" size={18} /></a><a className="btn btn-line" href={site.phones[0].href}>Call {site.phones[0].label}<Icon name="phone" size={18} /></a></div></>
        )}
        <button type="button" className="text-btn" onClick={() => { if (state === "sent") setData(blank); setState("idle"); }}>{state === "sent" ? "Send another enquiry" : "Edit my details"}</button>
      </div>
    );
  }

  const field = (name: "name" | "phone" | "email", label: string, type: string, auto: string) => (
    <div className="field">
      <label htmlFor={`${kind}-${name}`}>{label}</label>
      <input id={`${kind}-${name}`} name={name} type={type} autoComplete={auto} value={data[name]} onChange={(e) => change(name, e.target.value)} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${kind}-${name}-error` : undefined} />
      {errors[name] && <p className="error" id={`${kind}-${name}-error`}>{errors[name]}</p>}
    </div>
  );
  return (
    <form className="form" ref={form} onSubmit={submit} noValidate>
      {field("name", "Full name", "text", "name")}
      <div className="field-pair">{field("phone", "Mobile number", "tel", "tel")}{field("email", "Email address", "email", "email")}</div>
      <div className="field">
        <label htmlFor={`${kind}-topic`}>{topicLabel[kind]}</label>
        <select id={`${kind}-topic`} name="topic" value={data.topic} onChange={(e) => change("topic", e.target.value)} aria-invalid={!!errors.topic} aria-describedby={errors.topic ? `${kind}-topic-error` : undefined}>
          <option value="">Select one</option>{topics[kind].map((t) => <option key={t}>{t}</option>)}
        </select>
        {errors.topic && <p className="error" id={`${kind}-topic-error`}>{errors.topic}</p>}
      </div>
      <div className="field">
        <label htmlFor={`${kind}-message`}>{messageLabel[kind]}</label>
        <textarea id={`${kind}-message`} name="message" rows={4} value={data.message} onChange={(e) => change("message", e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? `${kind}-message-error` : undefined} />
        {errors.message && <p className="error" id={`${kind}-message-error`}>{errors.message}</p>}
      </div>
      <div className="trap" aria-hidden="true"><label>Website<input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="btn" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : sendLabel[kind]}<Icon name="arrow" size={18} /></button>
    </form>
  );
}
