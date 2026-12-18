import Reveal from "@/components/Reveal";
import { jobs } from "@/data/profile";
import Chips from "./Chips";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="Career"
          title="Professional experience"
          subtitle="Three companies, nine years, and a steady move from PHP developer to Lead Developer."
        />
        <div className="timeline">
          {jobs.map((job) => (
            <Reveal key={job.company} className="job">
              <div className="job-head">
                <h3>{job.title}</h3>
                <span className="when mono">{job.period}</span>
              </div>
              <div className="where">{job.company}</div>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Chips items={job.stack} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
