import type { Metadata } from "next";
import AuditForm from "@/components/AuditForm";
export const metadata: Metadata = {title:"Meet your new front office",description:"Tell us about your business and explore a managed front office.",alternates:{canonical:"/front-office-audit"}};
export default function FrontOfficeAudit(){
  return <section className="mx-auto max-w-2xl px-5 py-20 md:py-28">
    <a href="/" className="link text-sm">← Back to Ignite AI</a>
    <h1 className="h1 mt-8">Let's take it off your plate.</h1>
    <p className="lede mt-4 mb-8">Tell us how your business handles customer inquiries today. We'll discuss what we can take over and what a managed front office would look like for you.</p>
    {process.env.VERCEL_ENV === "preview" ? <div className="card" role="note">Preview only. Lead submissions are disabled to protect the live business workflow.</div> : <AuditForm/>}
  </section>;
}
