import { Moon, Sun } from "lucide-react";

type HeaderProps = {
  theme: "dark" | "light";
  activeSection: string;
  onToggleTheme: () => void;
};

const Header = ({ theme, activeSection, onToggleTheme }: HeaderProps) => {
  const menuOptions = [
    { link: "#home", name: "Home" },
    { link: "#about", name: "About" },
    { link: "#skills", name: "Skills" },
    { link: "#experience", name: "Experience" },
    { link: "#projects", name: "Projects" },
    { link: "#education", name: "Education" },
    { link: "#contact", name: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-20 mx-auto flex min-h-[76px] w-[min(1240px,calc(100%-48px))] items-center justify-between gap-6 border-b border-[var(--line)] bg-[var(--header-surface)] py-3.5 backdrop-blur-[16px] max-[1050px]:flex-wrap max-[1050px]:gap-3 max-[700px]:w-[calc(100%-32px)] max-[700px]:min-h-[68px] max-[700px]:gap-2 max-[700px]:py-2.5">
      <a
        className="card-brand"
        href="#home"
        aria-label="Dibaki Miguel Pharell home"
      >
        DMP
      </a>

      <nav className="card-nav" aria-label="Main navigation">
        {menuOptions.map((option) => (
          <a
            key={option.link}
            href={option.link}
            className="nav-link"
            aria-current={
              activeSection === option.link.slice(1) ? "location" : undefined
            }
          >
            {option.name}
          </a>
        ))}
      </nav>

      <button
        className="theme-toggle"
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      >
        {theme === "dark" ? (
          <Sun aria-hidden="true" />
        ) : (
          <Moon aria-hidden="true" />
        )}
      </button>

      <a
        className="card-button"
        href="mailto:pdibaki@gmail.com?subject=Portfolio%20inquiry"
      >
        Contact me
      </a>
    </header>
  );
};

export default Header;
