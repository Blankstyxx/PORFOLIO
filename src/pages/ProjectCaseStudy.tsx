import {
  ArrowRight,
  ArrowUp,
  Database,
  Globe2,
  Server,
  ShieldCheck,
} from "lucide-react";
import honeypotImage from "../assets/honey_pot.png";

const ProjectCaseStudy = () => {
  const stages = [
    { label: "Problem", id: "case-problem" },
    { label: "Objective", id: "case-objective" },
    { label: "Architecture", id: "case-architecture" },
    { label: "Tech Stack", id: "case-tech-stack" },
    { label: "Security", id: "case-security" },
    { label: "Data Flow", id: "case-data-flow" },
    { label: "Next Steps", id: "case-next-steps" },
  ];
  const architecture = [
    { icon: Globe2, label: "Internet" },
    { icon: Server, label: "Honeypots" },
    { icon: Database, label: "Event Collection" },
    { icon: ShieldCheck, label: "Processing / Python" },
  ];

  return (
    <div className="page-content case-study-page" id="case-study">
      <section className="case-study-hero">
        <div>
          <p className="eyebrow">Featured project / 01</p>
          <h1>Cyber Honeypot Platform</h1>
          <p>
            A security research platform designed to capture deceptive services,
            preserve evidence, and make attack behavior easier to understand.
          </p>
          <div className="tag-list">
            {["In development", "Architecture", "Research"].map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
        <img
          src={honeypotImage}
          alt="Researcher reviewing honeypot event data"
          loading="lazy"
          decoding="async"
        />
      </section>
      <nav className="case-study-toc" aria-label="Case study sections">
        {stages.map(({ label, id }) => (
          <a href={`#${id}`} key={id}>
            {label}
          </a>
        ))}
      </nav>
      <section className="case-study-layout">
        <div className="case-study-copy">
          <section id="case-problem">
            <h2>01. Problem</h2>
            <p>
              Security teams need a controlled way to observe opportunistic
              scans and connection attempts without exposing production
              services.
            </p>
          </section>
          <section id="case-objective">
            <h2>02. Objective</h2>
            <p>
              Build a modular honeypot platform that collects interactions,
              normalizes events, and presents useful findings for analysis.
            </p>
          </section>
          <section id="case-architecture">
            <h2>03. Architecture</h2>
            <div className="architecture-flow">
              {architecture.map(({ icon: Icon, label }, index) => (
                <div className="architecture-step" key={label}>
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                  {index < architecture.length - 1 && (
                    <ArrowRight className="flow-arrow" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </section>
          <section id="case-security">
            <h2>04. Security &amp; safeguards</h2>
            <p>
              Keep collection isolated, minimize stored data, and make the
              project’s research scope explicit.
            </p>
          </section>
        </div>
        <aside className="case-study-sidebar">
          <h2 id="case-tech-stack">Technology Stack</h2>
          <ul className="detail-list">
            <li>
              <strong>Frontend</strong>
              <span>Next.js, TypeScript, Tailwind CSS</span>
            </li>
            <li>
              <strong>Backend</strong>
              <span>Python, FastAPI</span>
            </li>
            <li>
              <strong>Data</strong>
              <span>PostgreSQL, Redis</span>
            </li>
            <li>
              <strong>Infrastructure</strong>
              <span>Docker, Linux</span>
            </li>
          </ul>
          <section id="case-data-flow">
            <h2>05. Data flow</h2>
            <p>
              Events are collected, normalized, enriched, and prepared for
              review.
            </p>
          </section>
          <section id="case-next-steps">
            <h2>06. Next steps</h2>
            <p>
              Prototype isolated services, validate event handling, and refine
              the dashboard.
            </p>
          </section>
          <a className="text-link" href="#projects">
            Back to projects <ArrowUp aria-hidden="true" />
          </a>
        </aside>
      </section>
    </div>
  );
};

export default ProjectCaseStudy;
