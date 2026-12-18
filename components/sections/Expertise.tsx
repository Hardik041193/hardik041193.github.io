import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { expertise } from "@/data/profile";
import SectionHeading from "./SectionHeading";

export default function Expertise() {
  return (
    <section id="expertise">
      <div className="container">
        <SectionHeading
          eyebrow="What I do"
          title="Three ways I can help your team"
          subtitle="One engineer, three strengths. Pick the role you are hiring for and download the matching CV below."
        />
        <div className="grid-3">
          {expertise.map((track) => (
            <Reveal as="article" key={track.title} className="card">
              <Icon name={track.icon} />
              <h3>{track.title}</h3>
              <p>{track.summary}</p>
              <ul>
                {track.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
