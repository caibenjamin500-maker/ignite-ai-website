import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "Information about website use and privacy inquiries.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy Notice" summary="Information about the website and how to contact us about your privacy.">
      <h2>Who we are</h2>
      <p>
        {site.name} is {site.legalStructure}, based in {site.location}.
        For privacy inquiries, email <a href={`mailto:${site.email}`} className="link">{site.email}</a>.
      </p>
      <h2>Current website and correspondence</h2>
      <p>
        The general and privacy inquiry form opens an email draft on your device and does not send
        your form entries to the website or a lead database. You choose whether to send that email.
        Live telephone demonstrations are currently unavailable. If you email us, your message and contact information may be used to
        respond to your inquiry, maintain necessary business records, and meet applicable
        legal obligations. Please do not send sensitive personal information or customer records.
      </p>
      <p>
        This website is hosted on Vercel. Hosting and network services may process technical
        information such as IP address, requested pages, timestamps, browser information and
        security or error logs to operate and protect the website.
      </p>
      <h2>Previous interactions</h2>
      <p>
        If you previously submitted an inquiry or used a demonstration, you can contact
        us with privacy questions or requests concerning that interaction. We are reviewing
        prior privacy notices and retention statements and will not guarantee a deletion
        date that has not been verified.
      </p>
      <h2>Privacy inquiries and rights</h2>
      <p>
        Depending on applicable law, you may have rights to access, correct or delete personal
        information or object to certain uses. Contact{" "}
        <a href={`mailto:${site.email}`} className="link">{site.email}</a> with your request.
        We will review applicable rights and respond in accordance with applicable law.
        Please do not send sensitive identity documents; an appropriate verification method
        can be considered if needed.
      </p>
      <p>
        You can also ask us to stop promotional emails. This informational website is not
        directed to children under 13. If you have a concern about information related to a
        child, please contact us.
      </p>
      <p>We may update this notice as information and practices are verified.</p>
    </LegalPage>
  );
}
