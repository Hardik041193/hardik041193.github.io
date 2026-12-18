import Reveal from "@/components/Reveal";
import { projects } from "@/data/profile";
import Chips from "./Chips";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="alt">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Key projects"
          subtitle="Client products I have built, led or supported. Details are limited to what client agreements allow."
        />
        <div className="grid-3">
          {projects.map((project) => (
            <Reveal as="article" key={project.name} className="card project">
              <span className="tag">{project.tag}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <Chips items={project.stack} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
