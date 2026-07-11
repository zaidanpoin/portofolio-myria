"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    // Trigger entrance animation after mount
    el.classList.add("opacity-100");
  }, []);

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="hero-gradient min-h-[100svh] flex items-center pt-16"
      aria-label="Hero section - Myria Masayu Setyaningtyas"
    >
      <div className="section-container w-full py-12 sm:py-16 md:py-28">
        <div
          ref={containerRef}
          className="flex flex-col-reverse md:flex-row items-center gap-8 sm:gap-10 md:gap-16 opacity-0 transition-opacity duration-700"
        >
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left min-w-0">
            {/* Badge */}
            <div className="flex justify-center md:justify-start mb-5">
              <span className="accent-badge">
                ✨ Available for Opportunities
              </span>
            </div>

            {/* Heading */}
            <h1 className="heading-display mb-4 text-[#1c1c1c]">
              Myria Masayu
              <br />
              <span style={{ color: "var(--accent)" }}>Setyaningtyas</span>
              <span className="text-[#5f5f5d]">, S.A.P.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-body-lg mb-2 max-w-lg mx-auto md:mx-0">
              Administrative &amp; HR Specialist
            </p>
            <p className="text-body mb-6 sm:mb-8 max-w-lg mx-auto md:mx-0">
              Data &amp; Document Management
            </p>

            {/* Stats — 2x2 grid on mobile, row on larger */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-4 sm:gap-6 justify-center md:justify-start mb-8 sm:mb-10">
              {[
                { value: "3.87", label: "GPA / 4.00" },
                { value: "55+", label: "SOP Authored" },
                { value: "587", label: "ASN Data Managed" },
                { value: "100+", label: "Clients / Month" },
              ].map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <div
                    className="text-xl sm:text-2xl font-semibold text-[#1c1c1c]"
                    style={{ letterSpacing: "-0.9px" }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-caption text-xs sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <a
                href="/cv-myria-masayu.pdf"
                download
                className="btn-primary"
                id="hero-download-cv"
                aria-label="Download CV Myria Masayu"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 12L3 7h3V1h4v6h3L8 12zM1 13h14v2H1v-2z" />
                </svg>
                Download CV
              </a>
              <button
                onClick={handleContactClick}
                className="btn-ghost"
                id="hero-contact-me"
                aria-label="Go to contact section"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4.5l-4 3v-3H2a2 2 0 0 1-2-2V2zm4 3h8v1H4V5zm0 2h6v1H4V7z" />
                </svg>
                Contact Me
              </button>
            </div>

            {/* Social links — stack on very small, row on larger */}
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 mt-6 sm:mt-8 justify-center md:justify-start">
              <a
                href="mailto:myria.masayu@gmail.com"
                className="text-caption hover:text-[#1c1c1c] transition-colors flex items-center gap-1.5"
                aria-label="Email Myria Masayu"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383-4.758 2.855L15 11.114v-5.73zm-.034 6.878L9.271 8.82 8 9.583 6.728 8.82l-5.694 3.44A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.739zM1 11.114l4.758-2.876L1 5.383v5.73z" />
                </svg>
                <span className="text-xs sm:text-sm truncate max-w-[200px] sm:max-w-none">myria.masayu@gmail.com</span>
              </a>
              <span className="text-[#eceae4] hidden sm:inline">|</span>
              <a
                href="https://www.instagram.com/myria.masayu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-caption hover:text-[#1c1c1c] transition-colors flex items-center gap-1.5"
                aria-label="Instagram Myria Masayu"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z" />
                </svg>
                @myria.masayu
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="flex-shrink-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              {/* Decorative rings — hidden on very small screens to prevent overflow */}
              <div
                className="absolute -inset-3 sm:-inset-4 rounded-full opacity-20 hidden sm:block"
                style={{
                  background:
                    "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />
              <div
                className="absolute -inset-1.5 sm:-inset-2 rounded-full border border-[#eceae4] hidden sm:block"
                aria-hidden="true"
              />

              <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-2xl overflow-hidden border-2 border-[#eceae4] shadow-lg">
                <Image
                  src="/images/myria-utama.jpeg"
                  alt="Myria Masayu Setyaningtyas - Administrative & HR Specialist"
                  fill
                  className="object-cover object-center"
                  priority
                  sizes="(max-width: 480px) 192px, (max-width: 640px) 224px, (max-width: 768px) 256px, 288px"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 bg-[#1c1c1c] text-[#fcfbf8] rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 text-[10px] sm:text-xs font-medium shadow-md">
                <span>Cumlaude</span>
                <br />
                <span className="text-[#DCA8A8]">GPA 3.87</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-10 sm:mt-16 animate-bounce opacity-40">
          <svg
            width="20"
            height="20"
            viewBox="0 0 16 16"
            fill="var(--charcoal)"
            aria-hidden="true"
          >
            <path d="M8 15l-7-7 1.4-1.4L8 12.2l5.6-5.6L15 8z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
