"use client";

import { useRef, useEffect, useState } from "react";

const skillGroups = [
  {
    id: "administration",
    title: "Administration",
    icon: "🗂️",
    skills: [
      { name: "Administration", level: 95 },
      { name: "Document Management", level: 92 },
      { name: "Data Analysis", level: 85 },
      { name: "Client Relations", level: 88 },
      { name: "Strategic Planning", level: 80 },
      { name: "Social Media Management", level: 82 },
    ],
  },
  {
    id: "microsoft",
    title: "Microsoft Office",
    icon: "🪟",
    skills: [
      { name: "Microsoft Word", level: 95 },
      { name: "Microsoft Excel", level: 88 },
      { name: "Microsoft PowerPoint", level: 90 },
    ],
  },
  {
    id: "google",
    title: "Google Workspace",
    icon: "🌐",
    skills: [
      { name: "Google Docs", level: 95 },
      { name: "Google Sheets", level: 88 },
      { name: "Google Drive", level: 93 },
      { name: "Gmail", level: 97 },
      { name: "Google Meet", level: 90 },
    ],
  },
  {
    id: "creative",
    title: "Creative Tools",
    icon: "🎨",
    skills: [
      { name: "Canva", level: 88 },
      { name: "VN Editor", level: 75 },
      { name: "CapCut", level: 78 },
    ],
  },
];

const languages = [
  { lang: "Indonesian", level: "Native", pct: 100 },
  { lang: "English", level: "Intermediate", pct: 65 },
];

function SkillBar({ name, level, visible }: { name: string; level: number; visible: boolean }) {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-[#1c1c1c]">{name}</span>
        <span className="text-caption text-xs opacity-60">{level}%</span>
      </div>
      <div className="progress-bar">
        <div
          className={`progress-bar-fill transition-all duration-1000 ease-out ${visible ? "" : ""}`}
          style={{
            width: visible ? `${level}%` : "0%",
            "--progress-width": `${level}%`,
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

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
            // Trigger skill bars
            entry.target.querySelectorAll(".skill-bar-fill").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.width = (el as HTMLElement).dataset.level + "%";
              }, i * 80 + 300);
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
        <div className="text-center mb-12 reveal">
          <span className="section-label">Skills</span>
          <h2 id="skills-heading" className="heading-section mt-2">
            Skills &amp; Tools
          </h2>
          <p className="text-body-lg max-w-xl mx-auto mt-4">
            Kemampuan teknis dan non-teknis yang mendukung kinerja profesional.
          </p>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 mb-10">
          {skillGroups.map((group, gIdx) => (
            <div
              key={group.id}
              className={`reveal reveal-delay-${(gIdx % 4 + 1) as 1 | 2 | 3 | 4} card card-hover`}
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="text-xl">{group.icon}</span>
                <h3 className="font-semibold text-[#1c1c1c]">{group.title}</h3>
              </div>
              <div className="space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-[#1c1c1c]">{skill.name}</span>
                      <span className="text-caption text-xs opacity-60">{skill.level}%</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="skill-bar-fill progress-bar-fill"
                        data-level={skill.level}
                        style={{ width: "0%" }}
                      />
                    </div>
                  </div>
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
          <div className="space-y-5">
            {languages.map((l) => (
              <div key={l.lang}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-[#1c1c1c]">{l.lang}</span>
                  <span className="accent-badge text-xs">{l.level}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="skill-bar-fill progress-bar-fill"
                    data-level={l.pct}
                    style={{ width: "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pill tags summary */}
        <div className="reveal mt-10 text-center">
          <p className="text-caption mb-4">All Skills at a glance</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              "Administration",
              "Document Management",
              "Data Analysis",
              "SOP Development",
              "Client Relations",
              "Microsoft Office",
              "Google Workspace",
              "Canva",
              "Social Media",
              "Strategic Planning",
              "Business Process",
              "Public Administration",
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
