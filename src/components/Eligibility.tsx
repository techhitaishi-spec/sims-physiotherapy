"use client";
import { useState } from "react";
import { Icon } from "./Icon";

const rules = {
  BPT: { ask: "Have you completed 10+2 with Bi.PC (Biology, Physics and Chemistry)?", yes: "You meet the basic requirement for the BPT.", no: "The BPT needs 10+2 with Bi.PC. Talk to us and we will explain your options." },
  MPT: { ask: "Do you have a BPT degree with at least 55%?", yes: "You meet the basic requirement for the MPT.", no: "The MPT needs a BPT degree with at least 55%. Talk to us about the next step." },
};

export function Eligibility() {
  const [program, setProgram] = useState<keyof typeof rules>("BPT");
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  const rule = rules[program];
  return (
    <div className="check">
      <div className="check-tabs" role="group" aria-label="Choose a program">{(Object.keys(rules) as (keyof typeof rules)[]).map((p) => <button key={p} type="button" aria-pressed={p === program} onClick={() => { setProgram(p); setAnswer(null); }}>{p}</button>)}</div>
      <p className="check-ask" key={program}>{rule.ask}</p>
      <div className="check-answers" role="group" aria-label="Your answer">{(["yes", "no"] as const).map((a) => <button key={a} type="button" aria-pressed={answer === a} onClick={() => setAnswer(a)}>{a === "yes" ? "Yes" : "No"}</button>)}</div>
      <div className="check-result" role="status">{answer && <p key={answer + program} data-ok={answer === "yes" || undefined}><Icon name={answer === "yes" ? "check" : "phone"} size={22} /><span>{rule[answer]} <a href="#enquiry">Send an enquiry</a> and the college will confirm the details.</span></p>}</div>
    </div>
  );
}
