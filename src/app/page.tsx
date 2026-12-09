import AuditForm from "@/components/AuditForm";
import IgniteEntrance from "@/components/IgniteEntrance";
import "./redesign.css";
import { site } from "@/lib/site";

/**
 * Regenerate hourly. This is what makes the availability line in the hero roll
 * over to the new month on its own, without anyone editing a file.
 */
export const revalidate = 3600;

/**
 * Structured data describing the business to search engines.
 *
 * Every field restates something that is true and visible on the page or on
 * the Google Business Profile — no ratings, no review counts, no staff
 * numbers. Markup that claims more than the page shows is what gets sites
 * penalised, and an invented star rating is exactly the kind of thing Google
 * acts on. The service-area list matches the Business Profile exactly.
 */
const SERVICE_AREA = [
  "Greenville",
  "Greer",
  "Simpsonville",
  "Mauldin",
  "Taylors",
  "Travelers Rest",
  "Fountain Inn",
  "Easley",
  "Spartanburg",
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description:
    "Managed AI reception, lead qualification, and booking systems for service businesses.",
  url: site.url,
  email: site.email,
  telephone: site.phone,
  logo: `${site.url}/icon.png`,
  image: `${site.url}/icon.png`,
  founder: { "@type": "Person", name: site.owner },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Greenville",
    addressRegion: "SC",
    addressCountry: "US",
  },
  areaServed: SERVICE_AREA.map((name) => ({
    "@type": "City",
    name,
    addressRegion: "SC",
  })),
  knowsAbout: [
    "AI receptionist",
    "lead qualification",
    "appointment booking automation",
    "after-hours call answering",
  ],
};


const outcomes = [
 ["01","Your phone is covered.","Inbound calls answered, relevant questions asked, and customer details captured while your crew works."],
 ["02","Your calendar stays organized.","Qualified customers can book into your existing calendar and receive confirmation."],
 ["03","Your inbox gets attention.","Customer email inquiries and routine responses handled within the agreed scope."],
 ["04","Your leads stay warm.","Thoughtful follow-up and seasonal reminders keep your business in mind without another task on your list."],
];
export default function Home() {
 return <>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}} />
 <IgniteEntrance />
 <div className="ig-home">
 <section className="ig-hero ig-wrap">
 <p className="ig-kicker"><span/> MANAGED FRONT OFFICE · ROOFING &amp; HVAC</p>
 <h1>You do the work.<br/><span>We handle the office.</span></h1>
 <p className="ig-lede">Calls, scheduling, customer emails and follow-up. Taken care of for you, so you can focus on the job in front of you.</p>
 <div className="ig-actions"><a className="ig-primary" href="#audit">Get a free front-office audit <span>↗</span></a><a className="ig-secondary" href="#overview">See how it works ↓</a></div>
 <div className="ig-strip"><span>Calls answered</span><span>Appointments scheduled</span><span>Customers followed up</span></div>
 </section>
 <section className="ig-wrap ig-section" id="overview">
 <p className="ig-kicker">THE OVERVIEW</p><h2>Imagine not having to think about the phone.</h2>
 <div className="ig-video">
 {process.env.NEXT_PUBLIC_VSL_URL ? <video controls playsInline preload="metadata" src={process.env.NEXT_PUBLIC_VSL_URL} aria-label="Ignite AI front office overview"/> : <div className="ig-video-placeholder"><img src="/ignite-logo.jpg" alt="" width="80" height="80"/><p>Meet your managed front office.</p><small>Overview video coming soon</small></div>}
 </div>
 </section>
 <section className="ig-wrap ig-section" id="problem"><p className="ig-kicker">THE REAL PROBLEM</p><h2>You shouldn't have to choose between doing a job and getting the next one.</h2><p className="ig-lede">On a roof, at a service call, or finally home for dinner — the office doesn't stop. We take care of the communication that would otherwise interrupt your day.</p></section>
 <section className="ig-wrap ig-section" id="systems"><p className="ig-kicker">OFF YOUR PLATE</p><h2>One front office. Taken care of.</h2><div className="ig-grid">{outcomes.map(([n,title,body])=><article key={n}><span className="ig-number">{n}</span><h3>{title}</h3><p>{body}</p></article>)}</div><p className="ig-note">No advertising, cold lead generation or sales closing. We focus on keeping the customers who already reach out to you.</p></section>
 <section className="ig-wrap ig-section" id="industries"><p className="ig-kicker">BUILT FOR THE TRADES</p><div className="ig-grid"><article><h3>Roofing</h3><p>From storm-season inquiries to inspection scheduling and past-customer reminders.</p></article><article><h3>HVAC</h3><p>From service requests to appointment confirmations and seasonal maintenance reminders.</p><a className="ig-secondary" href="/ai-receptionist-hvac">Explore HVAC coverage ↗</a></article></div></section>
 <section className="ig-wrap ig-section" id="process"><p className="ig-kicker">HOW IT WORKS</p><h2>No new system for you to babysit.</h2><div className="ig-steps">{[["Understand","We map your existing front office and agree on the coverage you need."],["Set up","We configure your workflows around your business and review them with you before going live."],["Manage","We monitor and maintain the setup as your business changes."]].map(([title,body],i)=><article key={title}><span className="ig-number">0{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div><p className="ig-note">Our existing 30-day setup-fee guarantee is subject to the <a className="link" href="/terms">Terms of Service</a>.</p></section>
 <section className="ig-wrap ig-section" id="about"><p className="ig-kicker">THE PEOPLE BEHIND IT</p><h2>Managed by us. Built around you.</h2><p className="ig-lede">Ignite AI is run by {site.owner} out of {site.location}. We design and manage the front office around the way your business already works.</p></section>
 <section className="ig-wrap ig-section ig-audit" id="audit"><div><p className="ig-kicker">LET'S MAKE WORK EASIER</p><h2>Take the office off your mind.</h2><p className="ig-lede">Start with a free 20-minute audit. We'll identify where inquiries are slipping through and what it would take to handle them.</p></div>{process.env.VERCEL_ENV === "production" ? <AuditForm/> : <div className="ig-preview"><h3>Audit form preview</h3><p>Submissions are disabled in this preview to protect live lead workflows.</p><fieldset disabled><label className="field-label">Your name<input className="field" placeholder="Your name"/></label><label className="field-label">Business name<input className="field" placeholder="Business name"/></label><label className="field-label">Email<input className="field" type="email" placeholder="Email"/></label><button className="ig-primary" disabled>Request my free audit</button></fieldset></div>}</section>
 </div></>;
}
