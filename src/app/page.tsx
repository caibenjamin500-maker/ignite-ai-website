import AuditForm from "@/components/AuditForm";
import { site } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  logo: `${site.url}/icon.png`,
  description: "An independent project exploring front-office technology for service businesses.",
};

const PROBLEMS = [
  {
    head: "Calls during a job",
    body: "Roofing and HVAC teams may be occupied on-site when someone calls. An incoming inquiry is an opportunity to respond, not guaranteed revenue.",
  },
  {
    head: "After-hours inquiries",
    body: "Customers sometimes need help outside office hours. Availability and urgent situations require clear expectations and an appropriate human or emergency contact.",
  },
  {
    head: "Follow-up on routine requests",
    body: "When information is spread between inboxes, calendars and notes, routine inquiries can be difficult to track and follow up on.",
  },
];

const CONCEPTS = [
  {
    name: "Reception",
    body: "Administrative technology can help organize routine incoming inquiries. Live availability, accuracy and limitations need to be assessed individually.",
    points: ["Clear identity", "Privacy and consent", "Human escalation"],
  },
  {
    name: "Qualification",
    body: "Basic intake can help distinguish ordinary administrative questions and service requests, without making professional, urgent or consequential decisions.",
    points: ["Relevant information only", "Clear service limitations", "Human review"],
  },
  {
    name: "Scheduling",
    body: "Calendars and organized records can make routine administration easier. A request does not guarantee availability or a confirmed appointment.",
    points: ["Availability is variable", "Accurate confirmations", "Respect communication preferences"],
  },
];

const DESIGN = [
  { n: "01", name: "Understand the problem", body: "Identify the administrative task and the information genuinely needed." },
  { n: "02", name: "Evaluate responsibly", body: "Consider accuracy, privacy, safety, accessibility and human oversight." },
  { n: "03", name: "Verify the outcome", body: "Measure actual results and limitations rather than assuming revenue or promising a particular outcome." },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="border-b border-[var(--line)] px-5 py-[var(--section-y)] md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Ignite AI · Front-office technology</p>
          <h1 className="h1 mt-5 max-w-4xl">Less time spent on routine administration.</h1>
          <p className="lede prose-measure mt-6">
            Ignite AI is an independent project exploring how technology can support everyday
            front-office work in roofing, HVAC and other service businesses.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a href="#systems" className="btn btn-primary">Explore the concepts</a>
            <a href="#contact" className="btn btn-secondary">Contact</a>
          </div>
          <p className="prose-measure mt-5 text-[15px] text-[var(--fg-3)]">
            Project information only. Live telephone demonstrations and paid engagements are not
            available at the moment; no particular result or revenue is guaranteed.
          </p>
        </div>
      </section>

      <section id="problem" aria-labelledby="problem-heading" className="border-b border-[var(--line)] px-5 py-[var(--section-y)] md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">The problem</p>
          <h2 id="problem-heading" className="h2 mt-4 max-w-2xl">Your phone rings while your crew is on a roof.</h2>
          <p className="prose-measure mt-5 text-[var(--fg-2)]">Busy service teams balance hands-on work with administrative responsibilities. These are three common challenges.</p>
          <dl className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-3">
            {PROBLEMS.map((p) => (
              <div key={p.head} className="border-t border-[var(--line)] pt-5">
                <dt className="h3">{p.head}</dt>
                <dd className="mt-2.5 text-[15px] leading-relaxed text-[var(--fg-2)]">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="systems" aria-labelledby="systems-heading" className="border-b border-[var(--line)] px-5 py-[var(--section-y)] md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Concepts</p>
          <h2 id="systems-heading" className="h2 mt-4 max-w-2xl">Three areas of front-office administration.</h2>
          <p className="prose-measure mt-5 text-[var(--fg-2)]">These descriptions illustrate general technology concepts, not available services or promised capabilities.</p>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {CONCEPTS.map((s) => (
              <li key={s.name} className="card flex flex-col">
                <h3 className="h3">{s.name}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[var(--fg-2)]">{s.body}</p>
                <ul className="mt-6 space-y-2 border-t border-[var(--line)] pt-5 text-[14px] text-[var(--fg-3)]">
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="industries" aria-labelledby="industries-heading" className="border-b border-[var(--line)] px-5 py-[var(--section-y)] md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Industries</p>
          <h2 id="industries-heading" className="h2 mt-4 max-w-2xl">Service-business administration.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <a href="/ai-receptionist-hvac" className="card group block transition-colors hover:border-[var(--accent)]">
              <h3 className="h3 group-hover:text-[var(--accent-text)]">HVAC companies →</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--fg-2)]">A look at routine inquiries, appointment scheduling and the limits of automated intake.</p>
            </a>
            <div className="card">
              <h3 className="h3">Roofing companies</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--fg-2)]">Roofing crews may need to organize messages and scheduling while working in the field.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="process" aria-labelledby="process-heading" className="border-b border-[var(--line)] px-5 py-[var(--section-y)] md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Our approach</p>
          <h2 id="process-heading" className="h2 mt-4 max-w-2xl">Practical, responsible technology.</h2>
          <ol className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-3">
            {DESIGN.map((s) => (
              <li key={s.n} className="border-t border-[var(--line)] pt-5">
                <p className="text-[13px] font-semibold tabular-nums text-[var(--fg-3)]">{s.n}</p>
                <h3 className="h3 mt-3">{s.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--fg-2)]">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" aria-labelledby="about-heading" className="border-b border-[var(--line)] px-5 py-[var(--section-y)] md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">About</p>
          <h2 id="about-heading" className="h2 mt-4 max-w-2xl">Based in the Upstate.</h2>
          <div className="prose-measure mt-5 space-y-4 text-[var(--fg-2)]">
            <p>Ignite AI is run by {site.owner} in {site.location}. Our focus is exploring the everyday administrative problems faced by local service businesses.</p>
            <p>This website shares information about the project. It is not an emergency or professional advice service.</p>
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-heading" className="px-5 py-[var(--section-y)] md:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span id="audit" aria-hidden="true" />
            <h2 id="contact-heading" className="h2">Get in touch.</h2>
            <p className="prose-measure mt-5 text-[var(--fg-2)]">
              For general questions about the project or privacy inquiries, use the contact form
              or email <a href={`mailto:${site.email}`} className="link">{site.email}</a>.
            </p>
            <p className="prose-measure mt-4 text-[var(--fg-3)]">
              This does not start a service agreement, reserve a booking, or enroll you in marketing.
              Do not include sensitive personal information or customer records.
            </p>
          </div>
          <AuditForm />
        </div>
      </section>
    </>
  );
}
