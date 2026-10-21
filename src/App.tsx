import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Skill from "./pages/Skill";
import Experience from "./pages/Experience";
import Project from "./pages/Project";
import ProjectCaseStudy from "./pages/ProjectCaseStudy";
import Education from "./pages/Education";
import Contact from "./pages/Contact";

type Theme = "dark" | "light";

const App = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    return window.localStorage.getItem("portfolio-theme") === "dark"
      ? "dark"
      : "light";
  });
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".page-content");
    const journeyBlocks =
      document.querySelectorAll<HTMLElement>(".journey-block");

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      journeyBlocks.forEach((block) => block.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          target.classList.toggle("is-visible", isIntersecting);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -12% 0px" },
    );
    let currentSectionId = "";
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.4;
      let currentSection = sections[0];

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) {
          currentSection = section;
        }
      });

      if (currentSection?.id && currentSection.id !== currentSectionId) {
        currentSectionId = currentSection.id;
        setActiveSection(currentSection.id);
      }
    };
    const journeyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ intersectionRatio, target }) => {
          target.classList.toggle("is-visible", intersectionRatio >= 0.5);
        });
      },
      { threshold: 0.5 },
    );

    sections.forEach((section) => observer.observe(section));
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    journeyBlocks.forEach((block) => journeyObserver.observe(block));
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      journeyObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header
        theme={theme}
        activeSection={activeSection}
        onToggleTheme={() =>
          setTheme((currentTheme) =>
            currentTheme === "dark" ? "light" : "dark",
          )
        }
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-[min(1240px,calc(100%-48px))] pb-16 max-[700px]:w-[calc(100%-32px)] max-[700px]:pb-10"
      >
        <Home />

        <About />

        <Skill />

        <Experience />

        <Project />

        <ProjectCaseStudy />

        <Education />

        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
