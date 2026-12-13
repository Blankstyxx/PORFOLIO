import type { CSSProperties } from "react";
import { ArrowRight, Circle, Download } from "lucide-react";
import teamImage from "../assets/kali icon.png";
import project from "../assets/honey_pot.png";
import cvFile from "../assets/Dibaki_Miguel_Pharell_CV.pdf";

const fullName = "Dibaki Miguel Pharell.";
const surnameStart = fullName.indexOf("Pharell");
const renderNameCharacters = (text: string, startIndex: number) =>
  Array.from(text).map((character, index) => {
    const characterIndex = startIndex + index;

    return (
      <span
        className="typing-character"
        key={characterIndex}
        style={
          {
            "--typing-delay": `${600 + characterIndex * 55}ms`,
            "--reverse-delay": `${(fullName.length - characterIndex - 1) * 24}ms`,
          } as CSSProperties
        }
      >
        {character}
      </span>
    );
  });

const stats = [
  { value: "02+", label: "Internships" },
  { value: "05+", label: "Security tools" },
  { value: "03+", label: "Development areas" },
  { value: "02", label: "Languages" },
];

const Home = () => (
  <div className="page-content home-page" id="home">
    <section className="home-hero">
      <div className="home-intro">
        <p className="eyebrow">Hello, I'm</p>
        <h1 aria-label={fullName}>
          <span className="typing-name" aria-hidden="true">
            {renderNameCharacters(fullName.slice(0, surnameStart), 0)}
            <span className="typing-highlight">
              {renderNameCharacters(fullName.slice(surnameStart), surnameStart)}
            </span>
          </span>
        </h1>
        <p className="role-line">
          Cybersecurity <i /> Networking <i /> Full-stack development
        </p>
        <p className="lead-copy">
          Cybersecurity student building practical experience across secure
          software, networking, and web application testing.
        </p>
        <div className="action-row">
          <a className="button button-primary" href="#projects">
            View my work <ArrowRight aria-hidden="true" />
          </a>
          <a
            className="button button-quiet"
            href={cvFile}
            download
          >
            <Download aria-hidden="true" /> Download my CV
          </a>
        </div>
      </div>
      <aside className="terminal-panel" aria-label="Profile summary">
        <p className="terminal-prompt">root@dmp:~$</p>
        <p className="terminal-command terminal-command-whoami">
          <span>#</span> whoami
        </p>
        <ul className="terminal-output terminal-output-whoami">
          <li>cybersecurity_student</li>
        </ul>
        <p className="terminal-command terminal-command-skills">
          <span>#</span> cat skills.md
        </p>
        <ul className="terminal-output terminal-output-skills">
          <li>Penetration Testing</li>
          <li>Networking</li>
          <li>Web_security</li>
          <li>Full_stack</li>
          <li>Problem_solving</li>
        </ul>
        <p className="terminal-command terminal-command-service">
          <span>#</span> systemctl dmp.service
        </p>
        <p className="online-state terminal-output-service">
          <Circle aria-hidden="true" /> Open to opportunities
        </p>
      </aside>
    </section>

    <ul className="stat-row" aria-label="Experience summary">
      {stats.map((stat) => (
        <li key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </li>
      ))}
    </ul>

    <section className="home-feature">
      <div>
        <p className="eyebrow">A little about me</p>
        <h2>Learn. Build. Secure.</h2>
        <p>
          Curious about how digital systems work and how to make them safer. I
          bring hands-on experience in cybersecurity, full-stack development,
          and computer networking.
        </p>
        <a className="text-link" href="#about">
          More about me <ArrowRight aria-hidden="true" />
        </a>
      </div>
      <img
        className="feature-visual about-visual"
        src={teamImage}
        alt="Cybersecurity team reviewing a technical dashboard"
        loading="lazy"
        decoding="async"
      />
    </section>

    <section className="home-feature">
      <div>
        <p className="eyebrow">Featured project</p>
        <h2>Cyber Honeypot Platform</h2>
        <p>
          A controlled research platform for capturing activity, preserving
          event data, and understanding attack patterns.
        </p>
        <a className="text-link" href="#case-study">
          View case study <ArrowRight aria-hidden="true" />
        </a>
      </div>
      <img
        className="feature-visual about-visual"
        src={project}
        alt="Cybersecurity team reviewing a technical dashboard"
        loading="lazy"
        decoding="async"
      />
    </section>
  </div>
);

export default Home;
