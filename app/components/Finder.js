"use client";
import { useState } from "react";
import { center } from "../content";
import { waLink } from "../whatsapp";

const rows = [
  { key: "goal", title: "I am preparing for", options: ["IELTS", "PTE", "School exams", "Not sure yet"] },
  { key: "level", title: "Today I feel", options: ["A beginner", "Halfway there", "Quite confident"] },
  { key: "time", title: "I can come in the", options: ["Morning", "Afternoon", "Evening"] },
];

const advice = {
  IELTS: "Section A: IELTS. Start with one full practice test so we know your weakest paper.",
  PTE: "Section B: PTE Academic. Start with a mock test on the computer.",
  "School exams": "Section C: School Tuition. Bring your last test paper to the first meeting.",
  "Not sure yet": "Talk to us first. We will help you choose between IELTS, PTE or tuition.",
};

export default function Finder() {
  const [form, setForm] = useState({ name: "", goal: "", level: "", time: "" });
  const ready = form.goal && form.level && form.time;

  const message = `Hello ${center.name}, I am ${form.name || "a student"}. Course: ${form.goal}. Level: ${form.level}. Preferred time: ${form.time}.`;

  return (
    <section id="finder" className="sheet omr">
      <p className="code">Q.7 — Fill the bubbles (use a dark finger)</p>
      <h2>Find your batch.</h2>

      <label className="name">
        Candidate’s name
        <input value={form.name} maxLength={40} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </label>

      {rows.map((row, n) => (
        <fieldset key={row.key}>
          <legend>
            <span>{n + 1}.</span> {row.title}
          </legend>
          {row.options.map((option) => (
            <label key={option} className="bubble">
              <input
                type="radio"
                name={row.key}
                checked={form[row.key] === option}
                onChange={() => setForm({ ...form, [row.key]: option })}
              />
              <i aria-hidden="true" />
              {option}
            </label>
          ))}
        </fieldset>
      ))}

      <div className="verdict" aria-live="polite">
        {!ready ? (
          <p className="code">Fill all three rows to see the examiner’s advice.</p>
        ) : (
          <>
            <p className="note big">{advice[form.goal]}</p>
            <a className="btn wa" href={waLink(message)} target="_blank" rel="noopener noreferrer">
              Send my answer sheet on WhatsApp
            </a>
          </>
        )}
      </div>
    </section>
  );
}
