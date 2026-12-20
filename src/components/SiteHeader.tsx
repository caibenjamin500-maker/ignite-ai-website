import Image from "next/image";

const NAV_LINKS = [
  { href: "/#problem", label: "The problem" },
  { href: "/#systems", label: "Concepts" },
  { href: "/#industries", label: "Industries" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2 md:px-8">
        <a href="/" className="flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-tight">
          <Image src="/ignite-logo.jpg" alt="" width={28} height={28} className="rounded-sm" priority />
          <span>Ignite AI</span>
        </a>
        <nav aria-label="Main">
          <ul className="flex flex-wrap items-center gap-4 text-[15px] md:gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="inline-block py-2 text-[var(--fg-2)] hover:text-[var(--fg)]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
