import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Website Terms of Use",
  description: "Information about the Ignite AI website and current availability.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage title="Website Terms of Use" summary="This website shares project information and provides a way to send general or privacy inquiries.">
      <h2>Website operator and purpose</h2>
      <p>
        {site.name} is {site.legalStructure}, based in {site.location}.
        The website provides general information about an independent project and its status.
        Nothing on the site creates a paid service agreement, booking, guarantee, or obligation
        to provide a service. Paid engagements and live telephone demonstrations are not currently available. Sending a general or privacy inquiry does not create a booking or authorize marketing.
      </p>
      <h2>Informational content</h2>
      <p>
        Website information is not professional, legal, financial, emergency, or technical advice.
        No example or statement guarantees revenue, bookings, availability or a particular outcome.
        For an immediate safety emergency, contact the appropriate emergency services.
      </p>
      <h2>Appropriate use</h2>
      <p>
        Do not use the site unlawfully, attempt unauthorized access, interfere with its operation,
        or submit personal information you are not authorized to provide.
      </p>
      <h2>Content and third-party material</h2>
      <p>
        Rights in website content belong to their respective owners or licensors. Nothing on the
        site grants a license to third-party intellectual property or represents that all
        material is exclusively owned by Ignite AI.
      </p>
      <h2>Legal rights and changes</h2>
      <p>
        Nothing on this site excludes rights, remedies, or liability that applicable law does
        not allow to be excluded. The website and this information may change. The revision
        date above identifies the current version.
      </p>
      <p>
        For details about personal information and privacy inquiries, see the{" "}
        <a href="/privacy" className="link">Privacy Notice</a>.
      </p>
    </LegalPage>
  );
}
