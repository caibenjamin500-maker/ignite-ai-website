import AuditForm from "@/components/AuditForm";
import Link from "next/link";
import { site } from "@/lib/site";

const services = [
["Calls & emails","Give customers a clear response, even when your crew is busy."],
["Scheduling","Qualify inquiries and arrange appointments around your availability."],
["Follow-ups","Keep open estimates and interested customers from being forgotten."],
["Customer relationships","Stay in touch with past customers through useful seasonal reminders."]
];

export default function Home(){
return <>
<section className="px-5 py-16 md:px-8 md:py-24 border-b border-[var(--line)]">
<div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
<div><p className="eyebrow">For roofing & HVAC businesses</p>
<h1 className="h1 mt-5">Run your business.<br/>We'll run your front office.</h1>
<p className="lede mt-6">Calls, emails, bookings and follow-ups. Managed for you, so you can focus on the job instead of the phone.</p>
<div className="mt-8 flex flex-wrap gap-4"><Link href="/vsl" className="btn btn-primary">See how it works</Link></div>
<p className="mt-4 text-base text-[var(--fg-2)]">Keep the leads you've already earned.</p></div>
<div className="overflow-hidden rounded-lg border border-[var(--line)] bg-[#101010] p-7 md:p-10">
<p className="eyebrow">Your customer journey</p>
{[["01","A customer reaches out"],["02","We handle the inquiry"],["03","An appointment is arranged"],["04","We keep the conversation going"]].map(([n,t])=><div key={n} className="flex items-center gap-4 border-b border-[var(--line)] py-5 last:border-0"><span className="text-[var(--accent-text)] font-bold">{n}</span><span className="text-xl font-semibold">{t}</span></div>)}
<p className="mt-5 text-base text-[var(--fg-2)]">You stay in control of the sale and the work.</p>
</div></div></section>
<section id="problem" className="px-5 py-[var(--section-y)] md:px-8 border-b border-[var(--line)]"><div className="mx-auto max-w-6xl"><h2 className="h2">You worked hard to earn those leads.</h2><p className="lede mt-4 max-w-3xl">A missed call, an unanswered email or a forgotten estimate can send a customer elsewhere. We help take those responsibilities off your plate.</p><Link href="/calculator" className="btn btn-secondary mt-6">Calculate what missed calls could cost you</Link></div></section>
<section id="systems" className="px-5 py-[var(--section-y)] md:px-8 border-b border-[var(--line)]"><div className="mx-auto max-w-6xl"><h2 className="h2">One less thing to manage.</h2><p className="lede mt-4">We agree on the communication tasks your business needs help with, then configure and manage the appropriate workflows.</p><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{services.map(([title,body])=><article className="card" key={title}><h3 className="h3">{title}</h3><p className="mt-3 text-[var(--fg-2)]">{body}</p></article>)}</div></div></section>
<section id="industries" className="px-5 py-[var(--section-y)] md:px-8 border-b border-[var(--line)]"><div className="mx-auto max-w-6xl"><h2 className="h2">Built around your trade.</h2><div className="mt-8 grid gap-5 md:grid-cols-2"><Link href="/managed-front-office-roofing" className="card"><h3 className="h3">Roofing companies</h3><p className="mt-3 text-[var(--fg-2)]">Inspection requests, open estimates and seasonal customer communication.</p></Link><Link href="/ai-receptionist-hvac" className="card"><h3 className="h3">HVAC companies</h3><p className="mt-3 text-[var(--fg-2)]">Busy-season inquiries, appointment coordination and maintenance reminders.</p></Link></div></div></section>
<section id="process" className="px-5 py-[var(--section-y)] md:px-8 border-b border-[var(--line)]"><div className="mx-auto max-w-6xl"><h2 className="h2">Simple from day one.</h2><div className="mt-8 grid gap-8 md:grid-cols-3">{[["Find the gaps","We review your existing process together."],["Agree on the scope","We configure and test supported workflows before going live."],["We manage it","We monitor, maintain and improve the agreed system."]].map(([t,d],i)=><div key={t}><p className="eyebrow">Step {i+1}</p><h3 className="h3 mt-3">{t}</h3><p className="mt-3 text-[var(--fg-2)]">{d}</p></div>)}</div></div></section>
<section id="about" className="px-5 py-12 md:px-8 border-b border-[var(--line)]"><div className="mx-auto max-w-6xl"><h2 className="h2">We don't sell leads.</h2><p className="lede mt-4">We help you keep them. Ignite AI is based in {site.location}. You handle pricing, technical decisions, sales and service delivery. We manage the agreed front-office work.</p></div></section>
<section id="audit" className="px-5 py-[var(--section-y)] md:px-8"><div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2"><div><h2 className="h2">Is your front office keeping up?</h2><p className="lede mt-5">Let's take twenty minutes to find out. If you already have everything covered, we'll tell you.</p></div><AuditForm/></div></section>
</>;
}
