import { site } from "@/lib/site";

export default function AuditForm() {
  return (
    <div className="card">
      <h3 className="h3">Inquiry form unavailable</h3>
      <p className="mt-3 text-[var(--fg-2)]">
        For general or privacy inquiries, email{" "}
        <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.
        Please do not send sensitive personal information or customer records.
      </p>
    </div>
  );
}
