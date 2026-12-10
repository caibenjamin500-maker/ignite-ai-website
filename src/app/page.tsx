import Image from "next/image";
import { site } from "@/lib/site";
import styles from "./relaunch.module.css";

const SERVICE_AREA = [
  "Greenville",
  "Greer",
  "Simpsonville",
  "Mauldin",
  "Taylors",
  "Travelers Rest",
  "Fountain Inn",
  "Easley",
  "Spartanburg",
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description:
    "Managed customer communication and appointment scheduling for roofing and HVAC businesses.",
  url: site.url,
  email: site.email,
  telephone: site.phone,
  logo: `${site.url}/icon.png`,
  image: `${site.url}/icon.png`,
  founder: { "@type": "Person", name: site.owner },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Greenville",
    addressRegion: "SC",
    addressCountry: "US",
  },
  areaServed: SERVICE_AREA.map((name) => ({
    "@type": "City",
    name,
    addressRegion: "SC",
  })),
  knowsAbout: [
    "AI receptionist",
    "lead qualification",
    "appointment booking automation",
    "after-hours call answering",
  ],
};


const services = [
  ["01", "Calls.", "Answered."],
  ["02", "Emails.", "Responded to."],
  ["03", "Appointments.", "Scheduled."],
  ["04", "Follow-ups.", "Taken care of."],
];

export default function Home() {
  return (
    <div className={styles.home}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className={styles.intro} aria-label="Ignite AI">
        <div className={styles.identity}>
          <Image src="/ignite-flame.webp" alt="" width={133} height={180} priority className={styles.logo} />
          <p className={styles.wordmark}>Ignite <span>AI</span></p>
        </div>
        <a className={styles.scroll} href="#problem" aria-label="Scroll to discover Ignite AI">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 9l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </a>
      </section>
      <section id="problem" className={styles.pitch}>
        <p className={styles.kicker}>For roofing &amp; HVAC businesses</p>
        <h1 className={styles.headline}>Your front office.<br/><span>Taken care of.</span></h1>
        <div className={styles.film}>
          {process.env.NEXT_PUBLIC_LAUNCH_FILM === "ready" ? (
            <video controls playsInline preload="metadata" className={styles.video} aria-label="Meet your new front office">
              <source src="/launch-film.mp4" type="video/mp4" />
            </video>
          ) : (
            <div className={styles.filmPlaceholder}>
              <span className={styles.filmEyebrow}>Ignite AI presents</span>
              <p>Meet your new<br/>front office.</p>
              <span className={styles.filmEyebrow}>Launch film · in production</span>
            </div>
          )}
        </div>
        <p className={styles.sub}>You handle the work. We handle the customer communication.</p>
      </section>
      <section id="systems" className={styles.service}>
        <h2>You do the work.</h2>
        <div className={styles.rows}>
          {services.map(([number, label, outcome]) => (
            <div className={styles.serviceRow} key={number}>
              <span className={styles.number}>{number}</span><span>{label}</span><span className={styles.outcome}>{outcome}</span>
            </div>
          ))}
        </div>
        <p className={styles.closing}>We've got the rest.</p>
      </section>
      <section id="audit" className={styles.conversion}>
        <h2>One less thing<br/>to worry about.</h2>
        <p className={styles.sub}>Built around your business. Managed by ours.</p>
        <a href="/front-office-audit" className={styles.cta}>Meet your new front office <span aria-hidden="true">↗</span></a>
      </section>
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Ignite AI</span>
        <nav aria-label="Footer"><a href="/ai-receptionist-hvac">HVAC</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav>
      </footer>
    </div>
  );
}
