import { useEffect, useState } from "react";
import AboutSection from "./components/AboutSection";
import BackToTopButton from "./components/BackToTopButton";
import ContactSection from "./components/ContactSection";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import SiteFooter from "./components/SiteFooter";
import SkillsSection from "./components/SkillsSection";
import {
  contactItems,
  roleWords,
  sectionLinks,
  skillItems,
  strengthItems,
  toolItems
} from "./data/portfolioData";
import { emptyFormValues, validateContactForm } from "./utils/contactForm";

function getStartingTheme() {
  try {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
  } catch {
    // Ignore storage access errors in locked-down browsers.
  }

  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }

  return "light";
}

function Portfolio() {
  const [theme, setTheme] = useState(getStartingTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [letterIndex, setLetterIndex] = useState(0);
  const [isDeletingRole, setIsDeletingRole] = useState(false);
  const [formValues, setFormValues] = useState(emptyFormValues);
  const [formErrors, setFormErrors] = useState({});
  const [feedback, setFeedback] = useState({
    type: "",
    message: ""
  });

  const currentRole = roleWords[roleIndex];
  const typedRole = currentRole.slice(0, letterIndex);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const useDarkMode = theme === "dark";

    document.documentElement.classList.toggle("dark-mode", useDarkMode);
    document.body.classList.toggle("dark-mode", useDarkMode);

    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage access errors in locked-down browsers.
    }
  }, [theme]);

  useEffect(() => {
    const isWordComplete = !isDeletingRole && letterIndex === currentRole.length;
    const isWordCleared = isDeletingRole && letterIndex === 0;
    let timerId = 0;

    if (isWordComplete) {
      timerId = window.setTimeout(() => {
        setIsDeletingRole(true);
      }, 1400);
    } else if (isWordCleared) {
      timerId = window.setTimeout(() => {
        setIsDeletingRole(false);
        setRoleIndex((currentIndex) => (currentIndex + 1) % roleWords.length);
      }, 45);
    } else {
      timerId = window.setTimeout(() => {
        setLetterIndex((currentIndex) => currentIndex + (isDeletingRole ? -1 : 1));
      }, isDeletingRole ? 45 : 85);
    }

    return () => {
      window.clearTimeout(timerId);
    };
  }, [currentRole, isDeletingRole, letterIndex]);

  useEffect(() => {
    if (!feedback.message) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setFeedback({
        type: "",
        message: ""
      });
    }, 4000);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [feedback]);

  useEffect(() => {
    function updatePageDetails() {
      const scrollTop = window.scrollY;
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;

      setScrollProgress(progress);
      setHeaderScrolled(scrollTop > 60);
      setShowBackToTop(scrollTop > 300);

      let nextActiveSection = "home";

      sectionLinks.forEach((link) => {
        const section = document.getElementById(link.id);

        if (section && scrollTop + 140 >= section.offsetTop) {
          nextActiveSection = link.id;
        }
      });

      setActiveSection(nextActiveSection);

      const skillsSection = document.getElementById("skills");

      if (skillsSection && skillsSection.getBoundingClientRect().top < window.innerHeight - 100) {
        setSkillsVisible(true);
      }

      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    }

    updatePageDetails();
    window.addEventListener("scroll", updatePageDetails);
    window.addEventListener("resize", updatePageDetails);

    return () => {
      window.removeEventListener("scroll", updatePageDetails);
      window.removeEventListener("resize", updatePageDetails);
    };
  }, []);

  function handleThemeToggle() {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  }

  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value
    }));

    setFormErrors((currentErrors) => ({
      ...currentErrors,
      [name]: ""
    }));

    if (feedback.message) {
      setFeedback({
        type: "",
        message: ""
      });
    }
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    const nextErrors = validateContactForm(formValues);

    setFormErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFeedback({
        type: "error",
        message: "Please check the form and try again."
      });
      return;
    }

    setFormValues(emptyFormValues);
    setFeedback({
      type: "success",
      message: "Thanks. The demo form passed validation and has been cleared."
    });
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleMenu() {
    setMenuOpen((currentState) => !currentState);
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  return (
    <>
      <div className="progress-bar" style={{ width: `${scrollProgress}%` }}></div>

      <Header
        activeSection={activeSection}
        headerScrolled={headerScrolled}
        menuOpen={menuOpen}
        onCloseMenu={closeMenu}
        onToggleMenu={toggleMenu}
        onToggleTheme={handleThemeToggle}
        sectionLinks={sectionLinks}
        theme={theme}
      />

      <main>
        <HeroSection typedRole={typedRole} />
        <AboutSection />
        <SkillsSection
          skillItems={skillItems}
          skillsVisible={skillsVisible}
          strengthItems={strengthItems}
          toolItems={toolItems}
        />
        <ProjectsSection />
        <ContactSection
          contactItems={contactItems}
          feedback={feedback}
          formErrors={formErrors}
          formValues={formValues}
          onFormSubmit={handleFormSubmit}
          onInputChange={handleInputChange}
        />
      </main>

      <SiteFooter currentYear={currentYear} />
      <BackToTopButton onClick={scrollToTop} show={showBackToTop} />
    </>
  );
}

export default Portfolio;
