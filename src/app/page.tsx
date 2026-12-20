import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="border-b border-[var(--line)] px-5 py-[var(--section-y)] md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Project status</p>
          <h1 className="h1 mt-5 max-w-3xl">Ignite AI</h1>
          <p className="lede prose-measure mt-6">
            An independent project exploring administrative tools for service businesses.
          </p>
          <div className="card mt-8 max-w-2xl">
            <h2 className="h3">Service availability</h2>
            <p className="mt-3 text-[var(--fg-2)]">
              We are reviewing service readiness and are not accepting paid engagements,
              free audits, or live telephone demonstrations at this time.
              Please do not call the previously advertised demo number.
            </p>
            <p className="mt-3 text-[var(--fg-2)]">
              This website is informational only and is not an emergency or professional advice service.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-primary">Contact information</a>
            <a href="/privacy" className="btn btn-secondary">Privacy notice</a>
          </div>
        </div>
      </section>
      <section id="contact" className="px-5 py-[var(--section-y)] md:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="h2">General and privacy inquiries</h2>
          <p className="prose-measure mt-4 text-[var(--fg-2)]">
            Email <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.
            Please do not send payment details, government identification, medical information,
            customer records, or other sensitive personal data.
          </p>
          <p className="prose-measure mt-4 text-[var(--fg-3)]">
            The website contact form is temporarily unavailable. For information about earlier
            interactions, see our <a className="link" href="/privacy">Privacy Notice</a>.
          </p>
          <span id="audit" aria-hidden="true" />
        </div>
      </section>
    </>
  );
}
