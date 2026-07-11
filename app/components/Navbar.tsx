"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#organization", label: "Organization" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Close mobile menu on scroll
      if (menuOpen) closeMenu();

      // Active section detection
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen, closeMenu]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-[#f7f4ed]/95 backdrop-blur-sm border-b border-[#eceae4] shadow-sm"
          : "bg-transparent"
      }`}
      style={{ fontFamily: "var(--font-inter), sans-serif" }}
    >
      <div className="section-container">
        <nav
          className="flex items-center justify-between h-16"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold text-[#1c1c1c] hover:opacity-80 transition-opacity"
            aria-label="Home - Myria Masayu Setyaningtyas"
          >
            <span className="w-8 h-8 rounded-full bg-[#DCA8A8] flex items-center justify-center text-white text-sm font-semibold">
              M
            </span>
            <span className="text-sm font-medium hidden sm:block">Myria Masayu</span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-6 list-none">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`nav-link cursor-pointer ${
                    activeSection === link.href.replace("#", "") ? "active" : ""
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/cv-myria-masayu.pdf"
              download
              className="btn-primary text-sm py-2 px-4"
              id="nav-download-cv"
              aria-label="Download CV Myria Masayu"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 12L3 7h3V1h4v6h3L8 12zM1 13h14v2H1v-2z" />
              </svg>
              Download CV
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2.5 rounded-md hover:bg-[rgba(28,28,28,0.04)] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            id="mobile-menu-toggle"
          >
            <span
              className={`block w-5 h-[2px] bg-[#1c1c1c] transition-all duration-300 origin-center ${
                menuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-[2px] bg-[#1c1c1c] transition-all duration-300 ${
                menuOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-[2px] bg-[#1c1c1c] transition-all duration-300 origin-center ${
                menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out relative z-10 bg-[#f7f4ed] ${
            menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 border-t border-[#eceae4]">
            <ul className="flex flex-col gap-1 list-none">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="w-full text-left px-3 py-3 rounded-md text-[#1c1c1c] text-sm hover:bg-[rgba(28,28,28,0.04)] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="pt-2 border-t border-[#eceae4] mt-1">
                <a
                  href="/cv-myria-masayu.pdf"
                  download
                  className="btn-primary w-full justify-center text-sm"
                  id="mobile-download-cv"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 12L3 7h3V1h4v6h3L8 12zM1 13h14v2H1v-2z" />
                  </svg>
                  Download CV
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Overlay when menu is open */}
      {menuOpen && (
        <div
          className="fixed inset-0 top-16 bg-black/20 backdrop-blur-[2px] md:hidden z-[-1]"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </header>
  );
}
