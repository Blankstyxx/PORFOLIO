import { Code2, Network, Shield, Wrench } from "lucide-react";
import { getDocumentationLink } from "../data/documentationLinks";

const categories = [
  {
    title: "Security & Testing",
    icon: Shield,
    skills: [
      "Kali Linux",
      "Nmap",
      "Wireshark",
      "Burp Suite",
      "Metasploit",
      "Hydra",
      "Aircrack-ng",
      "Gobuster",
      "Netcat",
      "John the Ripper",
    ],
  },
  {
    title: "Networking",
    icon: Network,
    skills: ["TCP/IP", "DNS", "HTTP/HTTPS", "Network setup", "Troubleshooting"],
  },
  {
    title: "Web Development",
    icon: Code2,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "Python",
      "Databases",
    ],
  },
  {
    title: "Tools & Practices",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Technical writing",
      "Security reporting",
      "TryHackMe",
    ],
  },
];

const Skill = () => (
  <div className="page-content skills-page" id="skills">
    <section className="page-heading">
      <p className="eyebrow">Capabilities</p>
      <h1>Technical Skills</h1>
      <p>Tools and technologies I work with.</p>
    </section>
    <section className="skill-grid" aria-label="Skill categories">
      {categories.map(({ title, icon: Icon, skills }) => (
        <article className="skill-tile" key={title}>
          <div className="tile-heading">
            <Icon aria-hidden="true" />
            <h2>{title}</h2>
          </div>
          <ul>
            {skills.map((skill) => (
              <li key={skill}>
                <a
                  className="skill-resource"
                  href={getDocumentationLink(skill)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {skill}
                </a>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  </div>
);

export default Skill;
