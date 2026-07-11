"use client";

import { useRef, useEffect } from "react";

const highlights = [
  { icon: "📱", label: "Infonesia Content Creator" },
  { icon: "🏆", label: "TIDAR CUP Team" },
  { icon: "🎙️", label: "Podcast Creator – Rakyat Djelita" },
  { icon: "🤝", label: "Influencer Coordinator" },
];

export default function Organization() {
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section
      id="organization"
      ref={sectionRef}
      className="section-py bg-[#f0f1f3]"
      aria-labelledby="org-heading"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 reveal">
          <span className="section-label">Organization</span>
          <h2 id="org-heading" className="heading-section mt-2">
            Organization &amp; Projects
          </h2>
          <p className="text-body-lg max-w-xl mx-auto mt-4">
            Aktif berorganisasi dan berkontribusi dalam berbagai proyek kreatif dan sosial.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="reveal card card-hover">
            {/* Org header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[rgba(220,168,168,0.15)] border border-[#eceae4] flex items-center justify-center text-2xl">
                  🇮🇩
                </div>
                <div>
                  <h3 className="font-semibold text-[#1c1c1c] text-lg">
                    Tunas Indonesia Raya (TIDAR)
                  </h3>
                  <p className="text-caption mt-0.5">Organization Committee</p>
                </div>
              </div>
              <span className="text-caption text-xs bg-[rgba(28,28,28,0.04)] px-3 py-1.5 rounded-full border border-[#eceae4] self-start sm:self-auto">
                Maret 2022 – Present
              </span>
            </div>

            <p className="text-body mb-6 leading-relaxed">
              Aktif sebagai bagian dari organisasi kepemudaan Tunas Indonesia Raya (TIDAR), berkontribusi dalam berbagai kegiatan nasional, pembuatan konten, dan koordinasi program.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <div
                  key={h.label}
                  className={`reveal reveal-delay-${(i + 1) as 1 | 2 | 3 | 4} flex items-center gap-3 p-3.5 rounded-lg border border-[#eceae4] hover:border-[rgba(28,28,28,0.3)] hover:bg-[rgba(28,28,28,0.02)] transition-all duration-200`}
                >
                  <span className="text-xl">{h.icon}</span>
                  <span className="text-sm font-medium text-[#1c1c1c]">
                    {h.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Divider & Impact */}
            <div className="mt-6 pt-6 border-t border-[#eceae4]">
              <p className="text-caption font-medium text-[#1c1c1c] opacity-50 uppercase tracking-wide text-xs mb-3">
                Key Contributions
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Content Strategy",
                  "Social Media",
                  "Event Management",
                  "Podcast Production",
                  "Community Building",
                ].map((tag) => (
                  <span key={tag} className="skill-pill text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
