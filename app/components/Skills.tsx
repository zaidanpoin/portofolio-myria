"use client";

import { useRef, useEffect } from "react";

const skillGroups = [
  {
    id: "administration",
    title: "Administration & Public Sector",
    icon: "🗂️",
    skills: [
      "Public Administration",
      "Document Management",
      "SOP Development",
      "Business Process",
      "Data Administration",
      "Client Relations",
      "Strategic Planning",
      "Social Media Management",
    ],
  },
  {
    id: "microsoft",
    title: "Microsoft Office",
    icon: "🪟",
    skills: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint"],
  },
  {
    id: "google",
    title: "Google Workspace",
    icon: "🌐",
    skills: ["Google Docs", "Google Sheets", "Google Drive", "Gmail", "Google Meet"],
  },
  {
    id: "creative",
    title: "Creative Tools",
    icon: "🎨",
    skills: ["Canva", "VN Editor", "CapCut"],
  },
];

const languages = [
  { lang: "Indonesian", level: "Native" },
  { lang: "English", level: "Intermediate" },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !visibleRef.current) {
            visibleRef.current = true;
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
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
      id="skills"
      ref={sectionRef}
      className="section-py"
      aria-labelledby="skills-heading"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 reveal">
          <span className="section-label">Skills</span>
          <h2 id="skills-heading" className="heading-section mt-2">
            Skills &amp; Tools
          </h2>
          <p className="text-body-lg max-w-xl mx-auto mt-4">
            Kemampuan teknis dan non-teknis yang mendukung kinerja profesional.
          </p>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10">
          {skillGroups.map((group, gIdx) => (
            <div
              key={group.id}
              className={`reveal reveal-delay-${((gIdx % 4) + 1) as 1 | 2 | 3 | 4} card card-hover`}
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="text-xl">{group.icon}</span>
                <h3 className="font-semibold text-[#1c1c1c]">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="reveal max-w-2xl mx-auto card card-hover">
          <div className="flex items-center gap-2 mb-5">
            <span className="text-xl">🌍</span>
            <h3 className="font-semibold text-[#1c1c1c]">Languages</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {languages.map((l) => (
              <div
                key={l.lang}
                className="flex items-center gap-2 px-4 py-2 bg-[rgba(28,28,28,0.02)] border border-[#eceae4] rounded-full"
              >
                <span className="text-sm font-medium text-[#1c1c1c]">{l.lang}</span>
                <span className="accent-badge text-xs">{l.level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pill tags summary */}
        <div className="reveal mt-10 text-center">
          <p className="text-caption mb-4 font-medium opacity-80">All Skills at a glance</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              "Public Administration",
              "Document Management",
              "SOP Development",
              "Business Process",
              "Data Administration",
              "Data Analysis",
              "Client Relations",
              "Strategic Planning",
              "Social Media Management",
              "Microsoft Office",
              "Google Workspace",
              "Canva",
            ].map((tag) => (
              <span key={tag} className="skill-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

