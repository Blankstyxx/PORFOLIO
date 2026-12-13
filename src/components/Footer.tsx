import { Mail } from "lucide-react";
import githubIcon from "../assets/github.png";
import linkedinIcon from "../assets/linkined.png";

const Footer = () => {
  return (
    <footer className="mx-auto flex min-h-16 w-[min(1240px,calc(100%-48px))] items-center justify-between gap-4 border-t border-[var(--line)] pt-4 text-[0.8rem] text-[var(--faint)] max-[700px]:w-[calc(100%-32px)]">
      <div className="card-brand small">DMP</div>
      <span>© {new Date().getFullYear()} Dibaki Miguel Pharell</span>
      <div className="social-links" aria-label="Social links">
        <a href="https://github.com/Blankstyxx" aria-label="GitHub">
          <img src={githubIcon} alt="" />
        </a>
        <a
          href="https://www.linkedin.com/in/dibaki-miguel-437b8a2a3"
          aria-label="LinkedIn"
          target="_blank"
          rel="noreferrer"
        >
          <img src={linkedinIcon} alt="" />
        </a>
        <a href="mailto:pdibaki@gmail.com" aria-label="Email">
          <Mail />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
