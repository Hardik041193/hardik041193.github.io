import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { recognition } from "@/data/profile";
import SectionHeading from "./SectionHeading";

export default function Recognition() {
  return (
    <section id="awards">
      <div className="container">
        <SectionHeading
          eyebrow="Recognition"
          title="Awards and education"
          subtitle="Recognised three years running for delivery quality and client impact."
        />
        <div className="grid-2">
          {recognition.map((item) => (
            <Reveal key={item.title} className="card award">
              <Icon name={item.icon} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
