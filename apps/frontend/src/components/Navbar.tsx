"use client";

import React, { useState, useEffect } from "react";

interface NavbarProps {
  onNavClick?: (targetId: string) => void;
}

export default function Navbar({ onNavClick }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Smooth scroll helper
  const handleScrollTo = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    setActiveSection(targetId);
    setMobileMenuOpen(false);

    if (onNavClick) {
      onNavClick(targetId);
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "portfolio", "techstack", "contact"];
      const scrollPosition = window.scrollY + 200; // offset for detection

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-xl border-b border-white/5 shadow-[0_0_15px_rgba(0,245,255,0.08)]">
        <div className="max-w-container-max mx-auto px-gutter h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-primary-container text-3xl" data-icon="terminal">
              terminal
            </span>
            <span className="font-mono text-xl font-bold text-primary tracking-tighter">
              ENGINEER_CORE_V2
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#hero"
              onClick={(e) => handleScrollTo(e, "hero")}
              className={`font-mono text-sm tracking-wide transition-colors ${
                activeSection === "hero"
                  ? "text-primary border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              System
            </a>
            <a
              href="#portfolio"
              onClick={(e) => handleScrollTo(e, "portfolio")}
              className={`font-mono text-sm tracking-wide transition-colors ${
                activeSection === "portfolio"
                  ? "text-primary border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Portfolio
            </a>
            <a
              href="#techstack"
              onClick={(e) => handleScrollTo(e, "techstack")}
              className={`font-mono text-sm tracking-wide transition-colors ${
                activeSection === "techstack"
                  ? "text-primary border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              TechStack
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className={`font-mono text-sm tracking-wide transition-colors ${
                activeSection === "contact"
                  ? "text-primary border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Contact
            </a>
          </div>

          {/* Utility Buttons */}
          <div className="flex items-center gap-4">
            {/* Terminal Actions */}
            <div className="hidden sm:flex gap-2">
              <button
                onClick={(e) => handleScrollTo(e, "hero")}
                className="material-symbols-outlined p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-high/50 rounded-lg transition-all"
                title="System Initialize"
              >
                terminal
              </button>
              <button
                onClick={(e) => handleScrollTo(e, "techstack")}
                className="material-symbols-outlined p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-high/50 rounded-lg transition-all"
                title="Show Stack Code"
              >
                code
              </button>
            </div>

            {/* CTA Button */}
            <button
              onClick={(e) => handleScrollTo(e, "contact")}
              className="bg-primary-container text-on-primary-container font-mono text-sm px-6 py-2.5 rounded-lg font-bold hover:scale-[0.97] hover:shadow-[0_0_15px_rgba(0,245,255,0.4)] active:scale-95 transition-all cursor-pointer"
            >
              Hire Me
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden material-symbols-outlined p-2 text-on-surface-variant hover:text-primary transition-all"
            >
              {mobileMenuOpen ? "close" : "menu"}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/5 bg-surface/95 backdrop-blur-xl py-4 flex flex-col items-center gap-4 shadow-xl">
            <a
              href="#hero"
              onClick={(e) => handleScrollTo(e, "hero")}
              className={`font-mono text-sm tracking-wide py-2 w-full text-center ${
                activeSection === "hero" ? "text-primary bg-white/5" : "text-on-surface-variant"
              }`}
            >
              System
            </a>
            <a
              href="#portfolio"
              onClick={(e) => handleScrollTo(e, "portfolio")}
              className={`font-mono text-sm tracking-wide py-2 w-full text-center ${
                activeSection === "portfolio" ? "text-primary bg-white/5" : "text-on-surface-variant"
              }`}
            >
              Portfolio
            </a>
            <a
              href="#techstack"
              onClick={(e) => handleScrollTo(e, "techstack")}
              className={`font-mono text-sm tracking-wide py-2 w-full text-center ${
                activeSection === "techstack" ? "text-primary bg-white/5" : "text-on-surface-variant"
              }`}
            >
              TechStack
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className={`font-mono text-sm tracking-wide py-2 w-full text-center ${
                activeSection === "contact" ? "text-primary bg-white/5" : "text-on-surface-variant"
              }`}
            >
              Contact
            </a>
          </div>
        )}
      </nav>
    </>
  );
}
