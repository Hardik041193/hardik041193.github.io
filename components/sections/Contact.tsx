import Reveal from "@/components/Reveal";
import { site } from "@/data/profile";

export default function Contact() {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Opportunity for Hardik Patel")}`;

  return (
    <section id="contact">
      <div className="container">
        <Reveal className="contact-box">
          <span className="eyebrow">Contact</span>
          <h2>Hiring a senior engineer? Let&apos;s talk.</h2>
          <p className="sub">
            I am open to senior and lead full stack or frontend roles: remote for any time zone,
            on-site or hybrid in India, or overseas with visa sponsorship. I usually reply within a
            day.
          </p>
          <div className="cta">
            <a className="btn btn-primary" href={mailto}>
              Email me
            </a>
            <a className="btn btn-ghost" href={site.linkedin} target="_blank" rel="noopener">
              Message on LinkedIn
            </a>
            <a className="btn btn-ghost" href={site.github} target="_blank" rel="noopener">
              GitHub
            </a>
            <a className="btn btn-ghost" href={site.phoneHref}>
              Call {site.phoneDisplay}
            </a>
          </div>
          <div className="contact-list">
            <span>✉ {site.email}</span>
            <span>📍 {site.location}</span>
            <span>🕒 IST (UTC+5:30), flexible with US and EU hours</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
