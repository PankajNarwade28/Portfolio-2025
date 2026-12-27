import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  Award,
  Briefcase,
  ChevronRight,
  FileText,
  Home,
  Mail,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from "lucide-react";
import { ResumeModal } from "../ResumeModal/ResumeModal";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { useTheme } from "../ThemeProvider/ThemeProvider";
import "./Navbar.css";

const API_BASE = process.env.REACT_APP_API_URL;

const navItems = [
  { id: "Home", label: "Home", Icon: Home },
  { id: "About", label: "About", Icon: User },
  { id: "Project", label: "Projects", Icon: Briefcase },
  { id: "Certification", label: "Certification", Icon: Award },
  { id: "Contact", label: "Contact", Icon: Mail },
];

const sectionIds = [...navItems.map(({ id }) => id), "Footer"];

export const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [isPdfOpen, setIsPdfOpen] = useState(false);
  const [socialData, setSocialData] = useState([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const navbarRef = useRef(null);
  const { theme, toggleTheme } = useTheme();
  const ThemeIcon = theme === "dark" ? Sun : Moon;

  const fetchSocialLinks = async () => {
    const data = await axios.get(`${API_BASE}/api/personal/links`);

    console.log("Social Links Data:", data.data);
    setSocialData(data.data);
  };

  useEffect(() => {
    fetchSocialLinks();
  }, []);

  useEffect(() => {
    let frameId = null;

    const updateScrollState = () => {
      const scrollPosition = window.scrollY;
      const navbarHeight = navbarRef.current?.offsetHeight ?? 76;
      const activationPoint = scrollPosition + navbarHeight + 16;
      const currentSection = sectionIds
        .slice()
        .reverse()
        .find((sectionId) => {
          const element = document.getElementById(sectionId);
          return (
            element &&
            element.getBoundingClientRect().top + scrollPosition <=
              activationPoint
          );
        });
      const totalScrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(scrollPosition > 24);
      setActiveSection(currentSection || "Home");
      setScrollProgress(
        totalScrollableHeight > 0
          ? Math.min((scrollPosition / totalScrollableHeight) * 100, 100)
          : 0,
      );
    };

    const handleScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        updateScrollState();
      });
    };

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const closeMenu = () => {
    setOpenMenu(false);
  };

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    closeMenu();

    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = navbarRef.current?.offsetHeight ?? 76;
      const elementTop =
        element.getBoundingClientRect().top + window.scrollY - navbarHeight;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      window.scrollTo({
        top: Math.max(0, elementTop),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const handleNavLinkClick = (event, sectionId) => {
    event.preventDefault();
    handleNavClick(sectionId);
  };

  const themeLabel = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;

  return (
    <>
      <nav
        ref={navbarRef}
        className={`navbar${scrolled ? " scrolled" : ""}`}
        aria-label="Main navigation"
      >
        <div className="nav-container">
          <a
            href="#Home"
            className="nav-brand"
            onClick={(event) => handleNavLinkClick(event, "Home")}
            aria-label="Portfolio home"
          >
            <span className="logo-container">
              <img
                src="./assets/images/logo3.png"
                alt=""
                className="nav-logo"
              />
              <span className="logo-glow" aria-hidden="true"></span>
            </span>
            <span className="brand-text">
              <span className="brand-name">Portfolio</span>
              <span className="brand-tagline">Full Stack Dev</span>
            </span>
          </a>

          <div className="nav-menu">
            <ul className="nav-list">
              {navItems.map(({ id, label, Icon }) => (
                <li key={id} className="nav-item">
                  <a
                    href={`#${id}`}
                    className={`nav-link${activeSection === id ? " active" : ""}`}
                    onClick={(event) => handleNavLinkClick(event, id)}
                    aria-current={
                      activeSection === id ? "location" : undefined
                    }
                  >
                    <Icon className="nav-link-icon" aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="navbar-actions">
            <Button
              variant="outline"
              size="icon"
              className="navbar-theme-toggle"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
            >
              <ThemeIcon aria-hidden="true" />
            </Button>
            <Button
              className="navbar-resume"
              onClick={() => setIsPdfOpen(true)}
            >
              <FileText aria-hidden="true" />
              <span>CV</span>
            </Button>

            <Sheet open={openMenu} onOpenChange={setOpenMenu}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="navbar-menu-trigger"
                  aria-label="Open navigation menu"
                  aria-expanded={openMenu}
                >
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                container={document.querySelector(".portfolio-theme")}
                className="navbar-sheet"
              >
                <SheetTitle className="sr-only">
                  Portfolio navigation
                </SheetTitle>
                <div className="mobile-sheet-header">
                  <div className="mobile-logo">
                    <img src="./assets/images/logo3.png" alt="" />
                    <span>Portfolio</span>
                  </div>
                  <SheetClose asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Close navigation menu"
                    >
                      <X aria-hidden="true" />
                    </Button>
                  </SheetClose>
                </div>

                <div className="mobile-sheet-body">
                  <ul className="mobile-nav-list">
                    {navItems.map(({ id, label, Icon }) => (
                      <li key={id} className="mobile-nav-item">
                        <SheetClose asChild>
                          <a
                            href={`#${id}`}
                            className={`mobile-nav-link${activeSection === id ? " active" : ""}`}
                            onClick={(event) => handleNavLinkClick(event, id)}
                            aria-current={
                              activeSection === id ? "location" : undefined
                            }
                          >
                            <Icon aria-hidden="true" />
                            <span>{label}</span>
                            <ChevronRight
                              className="mobile-nav-arrow"
                              aria-hidden="true"
                            />
                          </a>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>

                  <div className="mobile-sheet-footer">
                    <Button
                      className="mobile-resume-btn"
                      onClick={() => {
                        setIsPdfOpen(true);
                        closeMenu();
                      }}
                    >
                      <FileText aria-hidden="true" />
                      <span>View Resume</span>
                    </Button>

                    <div className="mobile-social-links">
                      {socialData
                        ?.filter((item) =>
                          ["instagram", "linkedin", "github"].includes(
                            item.platform,
                          ),
                        )
                        .map((item) => (
                          <a
                            key={item.id}
                            href={item.link_url}
                            className="mobile-social-link"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={item.display_text}
                          >
                            <img
                              src={item.logo_image_url}
                              alt=""
                              className="w-5 h-5 object-contain"
                            />
                          </a>
                        ))}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="scroll-progress" aria-hidden="true">
          <div
            className="progress-bar"
            style={{ width: `${scrollProgress}%` }}
          ></div>
        </div>
      </nav>

      <ResumeModal
        isOpen={isPdfOpen}
        onClose={() => setIsPdfOpen(false)}
      />
    </>
  );
};
