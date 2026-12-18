import Reveal from "@/components/Reveal";
import { about } from "@/data/profile";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="alt">
      <div className="container">
        <SectionHeading eyebrow="About" title="An engineer who owns the whole feature" />
        <div className="grid-2">
          {about.map((column, index) => (
            <Reveal key={index}>
              {column.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
