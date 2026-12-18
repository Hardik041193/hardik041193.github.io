import Reveal from "@/components/Reveal";
import { resumes } from "@/data/profile";
import SectionHeading from "./SectionHeading";

export default function Resume() {
  return (
    <section id="resume" className="alt">
      <div className="container">
        <SectionHeading
          eyebrow="Resume"
          title="Download the CV that fits your role"
          subtitle="Both are two pages, ATS-friendly PDFs."
        />
        <div className="grid-2">
          {resumes.map((resume) => (
            <Reveal key={resume.title} className="card">
              <h3>{resume.title}</h3>
              <p>{resume.summary}</p>
              <a className="btn btn-primary" href={resume.href} download>
                {resume.cta}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
