import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service information",
  description: "Ignite AI is reviewing service readiness and is not currently offering paid engagements.",
  alternates: { canonical: "/ai-receptionist-hvac" },
  robots: { index: false, follow: true },
};

export default function HVACPage() {
  return (
    <section className="px-5 py-[var(--section-y)] md:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="h1">Service information</h1>
        <p className="lede prose-measure mt-5">
          Ignite AI is developing administrative technology concepts for service businesses.
          Paid services and live demonstrations are currently unavailable. This site is not
          a source of emergency assistance or technical advice.
        </p>
        <a href="/" className="btn btn-secondary mt-8">See project status</a>
      </div>
    </section>
  );
}
