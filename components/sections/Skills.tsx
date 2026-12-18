import Reveal from "@/components/Reveal";
import { skillGroups } from "@/data/profile";
import Chips from "./Chips";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="alt">
      <div className="container">
        <SectionHeading
          eyebrow="Toolbox"
          title="Technical skills"
          subtitle="The technologies I work with day to day."
        />
        <div className="grid-3">
          {skillGroups.map((group) => (
            <Reveal key={group.title} className="card skill-group">
              <h3>{group.title}</h3>
              <Chips items={group.items} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
