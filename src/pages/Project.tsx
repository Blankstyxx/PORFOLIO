import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import honeypotImage from "../assets/honey_pot.png";
import portfolioImage from "../assets/profile2.jpg";
import cafcoopImage from "../assets/CAFCOOP_IMAGE.png";
import friendlyImage from "../assets/kali icon.png";
import usbImage from "../assets/profile.jpg";
import { getDocumentationLink } from "../data/documentationLinks";

const projects = [
  {
    title: "Personal Portfolio",
    description: "A responsive portfolio for engineering and security work.",
    category: "Web development",
    tags: ["React", "Tailwind", "TypeScript"],
    link: "https://github.com/Blankstyxx/PORTFOLIO",
    image: portfolioImage,
  },
  {
    title: "Cafcoop-LTD Web Application",
    description:
      "A full-stack web application for managing cafcoop cooperative operations.",
    category: "Web development",
    tags: ["React", "Node.js", "Express", "TypeScript", "Postgresql"],
    link: "https://github.com/Blankstyxx/CAFCOOP-LTD",
    image: cafcoopImage,
  },
  {
    title: "Friendly Beings Web Application",
    description:
      "A collection of beginner-friendly browser projects built with HTML, CSS, and JavaScript. The repository is designed for practice, experimentation, and hands-on learning in front-end development.",
    category: "Web development",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/Blankstyxx/Friendly_Beginner_Web_Projects",
    image: friendlyImage,
  },
  {
    title: "USB-STk",
    description:
      "A Windows automation toolkit for authorized lab testing, troubleshooting, and IT administration, designed to run silently from a writable USB drive while storing all generated files within the USB project folder.",
    category: "Security research",
    tags: ["Security", "Batch", "Powershell"],
    link: "https://github.com/Blankstyxx/USB-STk",
    image: usbImage,
  },
];

const filters = ["All projects", "Web development", "Security research"];

const Project = () => {
  const [activeFilter, setActiveFilter] = useState("All projects");
  const visibleProjects = projects.filter(
    (project) =>
      activeFilter === "All projects" || project.category === activeFilter,
  );

  return (
    <div className="page-content projects-page" id="projects">
      <section className="page-heading">
        <p className="eyebrow">Selected work</p>
        <h1>Projects</h1>
        <p>
          Security research, software engineering, and hands-on experimentation.
        </p>
      </section>
      <article className="featured-project">
        <div className="project-copy">
          <span className="project-label">
            Featured <span>In development</span>
          </span>
          <h2>Cyber Honeypot Platform</h2>
          <p>
            A controlled research platform designed to capture activity,
            normalize event data, preserve evidence, and surface useful
            patterns.
          </p>
          <ul className="tag-list" aria-label="Technology documentation">
            {[
              "Next.js",
              "TypeScript",
              "Python",
              "FastAPI",
              "PostgreSQL",
              "Redis",
              "Docker",
              "Linux",
            ].map((tag) => (
              <li className="tag" key={tag}>
                <a
                  href={getDocumentationLink(tag)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${tag} documentation`}
                >
                  {tag}
                </a>
              </li>
            ))}
          </ul>
          <a className="button button-primary" href="#case-study">
            View case study <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <img
          src={honeypotImage}
          alt="Cybersecurity research workstation"
          loading="lazy"
          decoding="async"
        />
      </article>
      <section className="other-projects">
        <h2>Other projects</h2>
        <div
          className="project-filters"
          role="group"
          aria-label="Filter projects"
        >
          {filters.map((filter) => (
            <button
              className="project-filter"
              type="button"
              key={filter}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {visibleProjects.length} projects
        </p>
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.title}>
              {project.image && (
                <img
                  className="project-card-image"
                  src={project.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              )}
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} on GitHub`}
              >
                <ArrowUpRight className="project-mark" aria-hidden="true" />
              </a>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tag-list" aria-label="Technology documentation">
                {project.tags.map((tag) => (
                  <li className="tag" key={tag}>
                    <a
                      href={getDocumentationLink(tag)}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${tag} documentation`}
                    >
                      {tag}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Project;
