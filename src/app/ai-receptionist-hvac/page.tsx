import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Front-office administration in HVAC",
  description: "An informational overview of routine HVAC front-office challenges and responsible automation.",
  alternates: { canonical: "/ai-receptionist-hvac" },
};

const topics = [
  { title: "Routine inquiries", body: "Customers may ask about appointment availability or whether a business serves their area. An inquiry is not a confirmed appointment or sale." },
  { title: "After-hours communication", body: "Businesses should communicate actual hours and availability clearly. Urgent situations require an appropriate human or emergency contact." },
  { title: "Scheduling and recordkeeping", body: "Keeping routine administrative information organized can support staff, while protecting personal information and avoiding unnecessary collection." },
];

export default function HVACPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12 md:py-20">
      <Link href="/" className="link link-block">← Back to Ignite AI</Link>
      <header className="max-w-3xl py-16 md:py-24">
        <p className="eyebrow mb-5">Home services / HVAC</p>
        <h1 className="h1 mb-6">Front-office administration in HVAC</h1>
        <p className="lede prose-measure">
          HVAC teams manage incoming questions, scheduling and routine messages alongside their
          work in the field. This page explores common administrative challenges and technology concepts.
        </p>
      </header>
      <section className="border-t border-[var(--line)] py-16">
        <h2 className="h2 mb-8">Common administrative challenges</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {topics.map((t) => <div className="card" key={t.title}>
            <h3 className="h3 mb-3">{t.title}</h3>
            <p className="text-[var(--fg-2)]">{t.body}</p>
          </div>)}
        </div>
      </section>
      <section className="border-t border-[var(--line)] py-16">
        <h2 className="h2 mb-5">What technology cannot promise</h2>
        <p className="prose-measure text-[var(--fg-2)]">
          Automated tools do not guarantee that every inquiry is answered, that an appointment
          will be available, or that a business will earn a particular amount. Human judgment,
          privacy, appropriate consent and safety remain important. Administrative tools are not
          substitutes for emergency services or HVAC technical advice.
        </p>
        <p className="prose-measure mt-4 text-[var(--fg-3)]">
          This is informational content, not an offer of a paid service or live demonstration.
        </p>
        <Link href="/#systems" className="btn btn-secondary mt-8">Explore front-office concepts</Link>
      </section>
    </div>
  );
}
