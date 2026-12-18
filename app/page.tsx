import Header from "@/components/Header";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Expertise from "@/components/sections/Expertise";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Recognition from "@/components/sections/Recognition";
import Resume from "@/components/sections/Resume";
import Skills from "@/components/sections/Skills";
import { site } from "@/data/profile";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Senior Full Stack Engineer",
  url: site.url,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  sameAs: [site.linkedin, site.github],
  knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "Laravel", "CakePHP", "Drupal", "WordPress", "PostgreSQL", "MySQL", "REST APIs"],
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <div id="top" />
        <Hero />
        <About />
        <Expertise />
        <Skills />
        <Experience />
        <Projects />
        <Recognition />
        <Resume />
        <Contact />
      </main>
      <footer>
        <div className="container">
          © 2026 {site.name}. Built with Next.js and TypeScript.
        </div>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
