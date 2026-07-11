"use client";

import { useRef, useEffect, useState } from "react";

const certifications = [
  {
    id: "cert-1",
    name: "Data Governance Specialist",
    issuer: "Rakamin Academy",
    year: "2025",
    icon: "📊",
    color: "#2563eb",
  },
  {
    id: "cert-2",
    name: "Maganghub Kemnaker Batch 2",
    issuer: "Kementerian Ketenagakerjaan",
    year: "2025",
    icon: "🏛️",
    color: "#059669",
  },
  {
    id: "cert-3",
    name: "Digipreneur Training",
    issuer: "Program Pelatihan Digital",
    year: "2022",
    icon: "💡",
    color: "#d97706",
  },
];

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCert, setActiveCert] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-rotate certifications
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCert((prev) => (prev + 1) % certifications.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="section-py bg-[#f0f1f3]"
      aria-labelledby="edu-heading"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 reveal">
          <span className="section-label">Education</span>
          <h2 id="edu-heading" className="heading-section mt-2">
            Education &amp; Certifications
          </h2>
          <p className="text-body-lg max-w-xl mx-auto mt-4">
            Latar belakang akademik dan sertifikasi profesional yang mendukung kompetensi.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-start">
          {/* Education card */}
          <div className="reveal">
            <div className="card card-hover h-full">
              <div className="flex items-center gap-2 mb-4 sm:mb-6">
                <span className="text-xl">🎓</span>
                <h3 className="font-semibold text-[#1c1c1c]">Formal Education</h3>
              </div>

              <div className="relative pl-8">
                {/* Timeline dot */}
                <div
                  className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-[#DCA8A8] bg-[#f7f4ed]"
                  aria-hidden="true"
                />
                <div className="absolute left-1.5 top-5 bottom-0 w-px bg-[#eceae4]" aria-hidden="true" />

                <div>
                  <div className="inline-block text-xs font-medium px-2.5 py-1 rounded-full mb-3"
                    style={{ background: "rgba(220,168,168,0.15)", color: "#a05050" }}>
                    2021 – 2025
                  </div>
                  <h4 className="font-semibold text-[#1c1c1c] text-base sm:text-lg leading-tight">
                    Universitas Nasional
                  </h4>
                  <p className="text-[#DCA8A8] font-medium mt-1 text-xs sm:text-sm">
                    Bachelor of Public Administration (S.A.P.)
                  </p>
                  <p className="text-body mt-3 leading-relaxed text-sm">
                    Menyelesaikan studi Sarjana Administrasi Publik dengan predikat kelulusan terbaik.
                  </p>

                  {/* GPA Badge — responsive layout */}
                  <div className="mt-4 sm:mt-5 inline-flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 bg-[rgba(28,28,28,0.04)] border border-[#eceae4] rounded-xl px-4 py-3">
                    <div>
                      <p className="text-xs text-[#5f5f5d] uppercase tracking-wide font-medium">GPA</p>
                      <p className="text-xl sm:text-2xl font-semibold text-[#1c1c1c]" style={{ letterSpacing: "-0.9px" }}>
                        3.87
                        <span className="text-sm font-normal text-[#5f5f5d]"> / 4.00</span>
                      </p>
                    </div>
                    <div className="hidden sm:block w-px h-10 bg-[#eceae4]" aria-hidden="true" />
                    <div className="sm:hidden w-full h-px bg-[#eceae4]" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#5f5f5d] uppercase tracking-wide font-medium">Predicate</p>
                      <p className="text-sm font-semibold" style={{ color: "#DCA8A8" }}>
                        ✨ Cumlaude
                      </p>
                    </div>
                  </div>

                  {/* Thesis / Focus */}
                  <div className="mt-4 sm:mt-5 p-3 sm:p-4 rounded-lg border border-[#eceae4] bg-[rgba(28,28,28,0.02)]">
                    <p className="text-xs font-medium text-[#5f5f5d] uppercase tracking-wide mb-2">Focus Areas</p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {["Public Administration", "Policy Analysis", "Organizational Management", "Public Service"].map(
                        (tag) => (
                          <span key={tag} className="skill-pill text-xs">{tag}</span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="reveal reveal-delay-2">
            <div className="card card-hover h-full">
              <div className="flex items-center gap-2 mb-4 sm:mb-6">
                <span className="text-xl">🏆</span>
                <h3 className="font-semibold text-[#1c1c1c]">Certifications</h3>
              </div>

              {/* Carousel dots — with larger tap targets */}
              <div className="flex gap-2 mb-6" role="tablist" aria-label="Certifications">
                {certifications.map((cert, i) => (
                  <button
                    key={cert.id}
                    onClick={() => setActiveCert(i)}
                    role="tab"
                    aria-selected={activeCert === i}
                    aria-label={`Show ${cert.name}`}
                    className={`relative h-6 flex items-center justify-center transition-all duration-300`}
                    style={{ minWidth: "24px" }}
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        activeCert === i ? "w-6 bg-[#1c1c1c]" : "w-1.5 bg-[#eceae4]"
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Active Cert Display */}
              <div
                key={activeCert}
                className="animate-fade-in"
                role="tabpanel"
                aria-label={certifications[activeCert].name}
              >
                <div
                  className="relative p-4 sm:p-6 rounded-xl border overflow-hidden mb-4"
                  style={{
                    borderColor: `${certifications[activeCert].color}30`,
                    background: `${certifications[activeCert].color}08`,
                  }}
                >
                  <div className="absolute top-3 right-3 text-3xl opacity-20">
                    {certifications[activeCert].icon}
                  </div>
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-4"
                    style={{ background: `${certifications[activeCert].color}18` }}
                  >
                    {certifications[activeCert].icon}
                  </div>
                  <h4 className="font-semibold text-[#1c1c1c] text-sm sm:text-base leading-tight mb-1">
                    {certifications[activeCert].name}
                  </h4>
                  <p className="text-caption text-xs sm:text-sm">{certifications[activeCert].issuer}</p>
                  <div className="mt-3">
                    <span
                      className="text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{
                        background: `${certifications[activeCert].color}18`,
                        color: certifications[activeCert].color,
                      }}
                    >
                      {certifications[activeCert].year}
                    </span>
                  </div>
                </div>
              </div>

              {/* All certs list */}
              <div className="space-y-2 sm:space-y-3">
                {certifications.map((cert, i) => (
                  <button
                    key={cert.id}
                    onClick={() => setActiveCert(i)}
                    className={`w-full text-left flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 min-h-[48px] ${
                      activeCert === i
                        ? "border-[rgba(28,28,28,0.3)] bg-[rgba(28,28,28,0.04)]"
                        : "border-[#eceae4] hover:border-[rgba(28,28,28,0.2)]"
                    }`}
                    aria-label={`Select ${cert.name}`}
                  >
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
                      style={{ background: `${cert.color}18` }}
                    >
                      {cert.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-[#1c1c1c] truncate">
                        {cert.name}
                      </p>
                      <p className="text-caption text-xs truncate">{cert.issuer}</p>
                    </div>
                    <span className="text-caption text-xs flex-shrink-0">{cert.year}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
