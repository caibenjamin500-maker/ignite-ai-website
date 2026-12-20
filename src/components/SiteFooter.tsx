import Image from "next/image";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] px-5 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <Image src="/ignite-logo.jpg" alt="" width={28} height={28} className="rounded-sm" />
              <span className="text-[15px] font-semibold tracking-tight">{site.name}</span>
            </div>
            <p className="mt-3 text-[14px] text-[var(--fg-3)]">{site.location}</p>
            <p className="mt-1 text-[14px]">
              <a href={`mailto:${site.email}`} className="link link-block">{site.email}</a>
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="space-y-2.5 text-[14px]">
              <li><a href="/" className="link link-block">Home</a></li>
              <li><a href="/#systems" className="link link-block">Front-office concepts</a></li>
              <li><a href="/ai-receptionist-hvac" className="link link-block">HVAC</a></li>
              <li><a href="/#contact" className="link link-block">Contact</a></li>
              <li><a href="/privacy" className="link link-block">Privacy Notice</a></li>
              <li><a href="/terms" className="link link-block">Website Terms of Use</a></li>
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t border-[var(--line)] pt-6 text-[13px] text-[var(--fg-3)]">
          © {new Date().getFullYear()} {site.name} — {site.legalStructure}.
        </p>
      </div>
    </footer>
  );
}
