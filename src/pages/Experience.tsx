const roles = [
  {
    year: "2026",
    title: "Full-Stack Web Development Intern",
    company: "Codexbase Network",
    dates: "Apr 2026 – Jul 2026",
    points: [
      "Developed and maintained web interfaces using React and TypeScript, with server-side work in Node.js.",
      "Contributed to web application workflows and security testing activities.",
    ],
    tags: ["React", "TypeScript", "Node.js", "Web Security"],
  },
  {
    year: "2025",
    title: "Networking Intern",
    company: "Branch Arc",
    dates: "Aug 2025 – Nov 2025",
    points: [
      "Supported network setup, connectivity checks, and troubleshooting.",
      "Used Nmap and Wireshark for network discovery and traffic analysis.",
    ],
    tags: ["Networking", "Troubleshooting", "Nmap", "Wireshark"],
  },
  {
    year: "2024",
    title: "Web Development Intern",
    company: "Digisol Group",
    dates: "Aug 2024 – Nov 2024",
    points: [
      "Developed and styled web pages using HTML, CSS, and JavaScript.",
      "Practiced responsive design and collaborative development.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
];

const Experience = () => (
  <div className="page-content experience-page" id="experience">
    <section className="page-heading">
      <p className="eyebrow">Work history</p>
      <h1>Professional Experience</h1>
      <p>Practical experience in development, networking, and cybersecurity.</p>
    </section>
    <ol className="experience-timeline">
      {roles.map((role) => (
        <li className="experience-entry" key={role.year}>
          <span className="timeline-year">{role.year}</span>
          <article className="experience-card">
            <div className="experience-title">
              <div>
                <h2>{role.title}</h2>
                <p>
                  {role.company} <span>/</span> {role.dates}
                </p>
              </div>
            </div>
            <ul className="experience-points">
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <ul className="tag-list">
              {role.tags.map((tag) => (
                <li className="tag" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  </div>
);

export default Experience;
