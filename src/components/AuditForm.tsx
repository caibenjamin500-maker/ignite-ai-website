"use client";

import { useId, useState, type FormEvent } from "react";
import { site } from "@/lib/site";

/**
 * A general/privacy inquiry composer. It opens the visitor's email client.
 * No form submission is sent to an application API or lead database.
 */
export default function AuditForm() {
  const uid = useId();
  const [topic, setTopic] = useState("General question");
  const [message, setMessage] = useState("");
  const [attempted, setAttempted] = useState(false);

  function compose(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!message.trim()) return;
    const subject = topic === "Privacy inquiry" ? "Ignite AI privacy inquiry" : "Ignite AI general inquiry";
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.trim())}`;
    setAttempted(true);
  }

  return (
    <form className="card" onSubmit={compose}>
      <h3 className="h3">General or privacy inquiry</h3>
      <p className="mt-3 text-[15px] text-[var(--fg-2)]">
        Write a message to open an email draft on your device. Nothing is sent automatically.
        This form does not send your entries to our website server.
      </p>
      <div className="mt-5">
        <label className="field-label" htmlFor={`${uid}-topic`}>Topic</label>
        <select className="field" id={`${uid}-topic`} value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option>General question</option>
          <option>Privacy inquiry</option>
        </select>
      </div>
      <div className="mt-5">
        <label className="field-label" htmlFor={`${uid}-message`}>Message</label>
        <textarea className="field min-h-[120px] resize-y" id={`${uid}-message`} required maxLength={1000}
          value={message} onChange={(e) => { setMessage(e.target.value); setAttempted(false); }}
          aria-describedby={`${uid}-hint`} />
        <p className="field-hint" id={`${uid}-hint`}>
          Please do not include payment details, government IDs, medical information, or customer records.
          See the <a href="/privacy" className="link">Privacy Notice</a>.
        </p>
      </div>
      <button type="submit" disabled={!message.trim()} className="btn btn-primary mt-6">Open email draft</button>
      {attempted && (
        <p role="status" className="mt-4 text-[15px] text-[var(--fg-2)]">
          If your email app opened, review the draft and send it yourself. If not, email{" "}
          <a href={`mailto:${site.email}`} className="link">{site.email}</a> directly.
        </p>
      )}
    </form>
  );
}
