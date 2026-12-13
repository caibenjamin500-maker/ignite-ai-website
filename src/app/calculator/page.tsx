"use client";

import { useState } from "react";
import Link from "next/link";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const quantity = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const fields = [
  { key: "missed", label: "Missed calls per month", hint: "Count unanswered calls, including after-hours calls.", max: 100000, step: 1 },
  { key: "qualified", label: "Percentage that are potential customers", hint: "Exclude spam, vendors and existing customers who aren't requesting new work.", max: 100, step: 1 },
  { key: "lost", label: "Percentage of those leads you never recover", hint: "Exclude callers you successfully reconnect with later.", max: 100, step: 1 },
  { key: "close", label: "Percentage of qualified leads you normally turn into jobs", hint: "Use your usual lead-to-paying-job conversion rate.", max: 100, step: 1 },
  { key: "value", label: "Average job revenue ($)", hint: "Use your own average across relevant jobs, not your largest project.", max: 10000000, step: 0.01 },
  { key: "margin", label: "Contribution margin (%)", hint: "Revenue left after direct job costs, before general overhead.", max: 100, step: 1 },
] as const;
type Key = typeof fields[number]["key"];
const initial: Record<Key,string> = { missed: "", qualified: "", lost: "", close: "", value: "", margin: "" };
const example: Record<Key,string> = { missed: "20", qualified: "60", lost: "50", close: "30", value: "1200", margin: "30" };

export default function Calculator() {
  const [inputs, setInputs] = useState(initial);
  const valid = (f: typeof fields[number]) => inputs[f.key].trim() !== "" && Number.isFinite(Number(inputs[f.key])) && Number(inputs[f.key]) >= 0 && Number(inputs[f.key]) <= f.max;
  const ready = fields.slice(0,5).every(valid);
  const hasMargin = valid(fields[5]);
  const n = (key: Key) => Number(inputs[key]);
  const leads = n("missed") * n("qualified") / 100 * n("lost") / 100;
  const jobs = leads * n("close") / 100;
  const revenue = jobs * n("value");
  const contribution = revenue * n("margin") / 100;

  return <section className="px-5 py-12 md:px-8 md:py-20">
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow">Free tool for roofing &amp; HVAC businesses</p>
      <h1 className="h1 mt-4 max-w-4xl">What could missed calls be costing you?</h1>
      <p className="lede mt-5 max-w-3xl">Plug in your own numbers to estimate the revenue you may be missing when customers cannot reach you. No sign-up. No email required.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" className="btn btn-secondary" onClick={() => setInputs({...example})}>Try an illustrative example</button>
        <button type="button" className="link link-block" onClick={() => setInputs({...initial})}>Clear inputs</button>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="card space-y-6">
          <h2 className="h2">Your numbers</h2>
          {fields.map(f => <div key={f.key}>
            <label htmlFor={f.key} className="block font-semibold text-lg mb-2">{f.label}{f.key === "margin" ? " (optional)" : ""}</label>
            <input className="field" id={f.key} type="number" min={0} max={f.max} step={f.step} inputMode="decimal" value={inputs[f.key]} aria-describedby={f.key+"-hint"} aria-invalid={inputs[f.key] !== "" && !valid(f) ? true : undefined} onChange={e => setInputs(prev => ({...prev,[f.key]:e.target.value}))}/>
            <p id={f.key+"-hint"} className="mt-2 text-sm text-[var(--fg-2)]">{f.hint}</p>
            {inputs[f.key] !== "" && !valid(f) && <p className="mt-1 text-sm text-[var(--error)]">Enter a number between 0 and {quantity.format(f.max)}.</p>}
          </div>)}
        </div>
        <div className="card self-start" aria-live="polite">
          <p className="eyebrow">Your estimate</p>
          <h2 className="h2 mt-4">Potential monthly revenue missed</h2>
          <p className="mt-4 text-4xl md:text-5xl font-bold text-[var(--accent-text)] tabular-nums">{ready ? currency.format(revenue) : "—"}</p>
          {!ready && <p className="mt-3 text-[var(--fg-2)]">Enter the first five numbers to see your estimate.</p>}
          <dl className="mt-7 space-y-4">
            {[
              ["Unrecovered qualified leads / month",ready ? quantity.format(leads) : "—"],
              ["Potential jobs missed / month",ready ? quantity.format(jobs) : "—"],
              ["Potential annual revenue at the same monthly rate",ready ? currency.format(revenue * 12) : "—"],
              ["Potential monthly contribution missed",ready && hasMargin ? currency.format(contribution) : "—"],
            ].map(([label,value]) => <div key={label} className="flex flex-wrap justify-between gap-2 border-t border-[var(--line)] pt-4"><dt className="text-[var(--fg-2)]">{label}</dt><dd className="font-semibold tabular-nums">{value}</dd></div>)}
          </dl>
          <p className="mt-6 text-sm text-[var(--fg-2)]">Estimate only, not a forecast or guaranteed recoverable revenue. Fractional jobs represent an expected average. Annual figures assume the same monthly demand throughout the year; seasonal businesses may differ substantially. Revenue is not profit.</p>
          <details className="mt-5 border-t border-[var(--line)] pt-4"><summary className="cursor-pointer font-semibold">How we calculate it</summary><p className="mt-3 text-sm text-[var(--fg-2)]">Missed calls × potential customer percentage × unrecovered percentage × normal close rate × average job revenue. Contribution equals estimated revenue multiplied by your contribution margin.</p></details>
          <div className="mt-8 border-t border-[var(--line)] pt-6"><h3 className="h3">Want help closing the gap?</h3><p className="mt-2 text-[var(--fg-2)]">Ignite AI helps manage the calls, emails, bookings and follow-ups your business already receives.</p><Link href="/#audit" className="btn btn-primary mt-5">Request a free front-office audit</Link><p className="mt-3 text-sm text-[var(--fg-2)]">Completely optional. Your calculator inputs are not submitted to us.</p></div>
        </div>
      </div>
    </div>
  </section>;
}
