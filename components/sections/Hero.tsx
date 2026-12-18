import Reveal from "@/components/Reveal";
import RoleTyper from "@/components/RoleTyper";
import { roles, site, stats } from "@/data/profile";

const snippet: [string, string][] = [
  ["role", '"Senior Engineer / Lead"'],
  ["experience", '"9 years"'],
  ["frontend", '["React", "Next.js", "TypeScript"]'],
  ["backend", '["Node.js", "Laravel", "CakePHP"]'],
  ["cms", '["Drupal", "WordPress", "Strapi"]'],
  ["data", '["PostgreSQL", "MySQL", "Prisma"]'],
];

export default function Hero() {
  return (
    <div className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="badge">
              <i className="dot" /> Open to senior and lead roles: remote, India, or relocation
            </span>
            <h1>
              Hi, I&apos;m <span className="grad">{site.name}</span>
            </h1>
            <RoleTyper roles={roles} />
            <p className="lead">
              9 years shipping production web applications end to end. I build React, Next.js and
              TypeScript front ends on top of Node.js, Laravel and CakePHP back ends, and I led a
              team of 7 as Lead Developer for 3.5 years.
            </p>
            <div className="cta">
              <a className="btn btn-primary" href="#contact">
                Hire me
              </a>
              <a className="btn btn-ghost" href="#resume">
                Download CV
              </a>
              <a className="btn btn-ghost" href={site.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
              <a className="btn btn-ghost" href={site.github} target="_blank" rel="noopener">
                GitHub
              </a>
            </div>
            <div className="hero-meta">
              <span>📍 Ahmedabad, India (IST, UTC+5:30)</span>
              <span>⚡ Available immediately or within 30 days</span>
            </div>
          </div>

          <div className="hero-card" aria-hidden="true">
            <div className="bar">
              <i />
              <i />
              <i />
            </div>
            <pre className="mono">
              <span className="k">const</span> hardik = {"{\n"}
              {snippet.map(([key, value]) => (
                <span key={key}>
                  {"  "}
                  <span className="p">{key}</span>: <span className="s">{value}</span>,{"\n"}
                </span>
              ))}
              {"  "}
              <span className="p">ledTeamOf</span>: <span className="k">7</span>,{"\n"}
              {"  "}
              <span className="p">openToWork</span>: <span className="k">true</span>,{"\n"}
              {"};"}
            </pre>
          </div>
        </div>

        <div className="stats">
          {stats.map((stat) => (
            <Reveal key={stat.label} className="stat">
              <b className="grad">{stat.value}</b>
              <span>{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
