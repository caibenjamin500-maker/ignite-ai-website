import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Telephone demonstration information",
  description: "Information about the former live telephone demonstration and privacy inquiries.",
  alternates: { canonical: "/demo" },
  robots: { index: false, follow: true },
};

export default function Demo() {
  return (
    <section className="px-5 py-[var(--section-y)] md:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="h1">Telephone demonstration</h1>
        <p className="lede prose-measure mt-5">
          The live telephone demonstration is not currently available. Please do not dial the previously
          advertised demo number. For general information about front-office technology, explore the concepts on our homepage.
        </p>
        <p className="prose-measure mt-5 text-[var(--fg-2)]">
          If you have questions about information from a previous demonstration, contact{" "}
          <a href={`mailto:${site.email}`} className="link">{site.email}</a>.
          Read our <a href="/privacy" className="link">Privacy Notice</a> for more information.
        </p>
        <a href="/" className="btn btn-secondary mt-8">Return to home</a>
      </div>
    </section>
  );
}
