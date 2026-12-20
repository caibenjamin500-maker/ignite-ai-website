import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Demonstration unavailable",
  description: "Live telephone demonstrations are currently unavailable.",
  alternates: { canonical: "/demo" },
  robots: { index: false, follow: true },
};

export default function Demo() {
  return (
    <section className="px-5 py-[var(--section-y)] md:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="h1">Live demo unavailable</h1>
        <p className="lede prose-measure mt-5">
          Ignite AI is reviewing service readiness. Please do not dial the previously
          advertised demonstration number. No live demonstrations are currently offered on this website.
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
