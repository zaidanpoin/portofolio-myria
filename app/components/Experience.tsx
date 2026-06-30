"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";

const experiences = [
  {
    id: "pu",
    org: "Kementerian Pekerjaan Umum (BPSDM)",
    position: "Analis SDM Aparatur (Intern)",
    period: "November 2025 – Mei 2026",
    icon: "🏛️",
    logo: "/images/logo-pu.png",
    color: "#2563eb",
    responsibilities: [
      "Menyusun 55 SOP untuk keperluan operasional BPSDM",
      "Merancang Business Process Map FY2026",
      "Mengelola data kompetensi 587 ASN",
      "Menyusun Memorandum Urgensi Sertifikasi Kompetensi",
    ],
    images: ["/images/pu1.jpeg", "/images/pu2.jpeg", "/images/pu3.png"],
    highlights: [
      { value: "55", label: "SOP Disusun" },
      { value: "587", label: "ASN Data" },
      { value: "1", label: "BP Map FY2026" },
    ],
  },
  {
    id: "kemendagri",
    org: "Kementerian Dalam Negeri",
    position: "Fasilitasi Urusan Perkotaan (Intern)",
    period: "September 2024 – Desember 2024",
    icon: "🏛️",
    logo: null,
    color: "#059669",
    responsibilities: [
      "Menyusun surat resmi dan dokumentasi kegiatan",
      "Melaksanakan Smart City Assessment (ACSN)",
      "Implementasi ISO 37120 & ISO 37122",
      "Inventarisasi ±100 dokumen kerja sama",
      "Panitia Integrated Technology Event (JIEXPO)",
    ],
    images: [],
    highlights: [
      { value: "100+", label: "Dokumen" },
      { value: "2", label: "ISO Standards" },
      { value: "1", label: "JIEXPO Event" },
    ],
  },
  {
    id: "ferista",
    org: "Ferista Studio",
    position: "Owner Representative",
    period: "Oktober 2021 – Present",
    icon: "🏢",
    logo: null,
    color: "#DCA8A8",
    responsibilities: [
      "Mengelola administrasi >100 klien/bulan",
      "Menjadwalkan operasional studio harian",
      "Komunikasi pelanggan dan service excellence",
      "Konten Instagram (>15.000 views/bulan)",
    ],
    images: [],
    highlights: [
      { value: "100+", label: "Klien/Bulan" },
      { value: "15K+", label: "IG Views/Bln" },
      { value: "3+", label: "Tahun Kerja" },
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 150);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-py"
      aria-labelledby="experience-heading"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="section-label">Experience</span>
          <h2 id="experience-heading" className="heading-section mt-2">
            Experience Journey
          </h2>
          <p className="text-body-lg max-w-xl mx-auto mt-4">
            Perjalanan profesional di instansi pemerintahan dan sektor swasta.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line – desktop */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#eceae4] -translate-x-1/2"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, idx) => (
              <div
                key={exp.id}
                className={`reveal reveal-delay-${(idx + 1) as 1 | 2 | 3} relative flex flex-col md:flex-row gap-6 items-start ${
                  idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content card */}
                <div
                  className={`flex-1 card card-hover ${
                    idx % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  }`}
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3 flex-1">
                      {exp.logo ? (
                        <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#eceae4] flex-shrink-0 bg-white flex items-center justify-center">
                          <Image
                            src={exp.logo}
                            alt={`Logo ${exp.org}`}
                            width={36}
                            height={36}
                            className="object-contain"
                          />
                        </div>
                      ) : (
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
                          style={{ background: `${exp.color}18` }}
                          aria-hidden="true"
                        >
                          {exp.icon}
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold text-[#1c1c1c] text-base leading-tight">
                          {exp.org}
                        </h3>
                        <p
                          className="text-sm font-medium mt-0.5"
                          style={{ color: exp.color }}
                        >
                          {exp.position}
                        </p>
                      </div>
                    </div>
                    <span className="text-caption text-xs whitespace-nowrap bg-[rgba(28,28,28,0.04)] px-2.5 py-1 rounded-full border border-[#eceae4] flex-shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2 mb-5" role="list">
                    {exp.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-body text-sm">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                          style={{ background: exp.color }}
                          aria-hidden="true"
                        />
                        {r}
                      </li>
                    ))}
                  </ul>

                  {/* Highlight stats */}
                  <div className="flex flex-wrap gap-4 pt-4 border-t border-[#eceae4]">
                    {exp.highlights.map((h) => (
                      <div key={h.label}>
                        <span
                          className="text-lg font-semibold"
                          style={{ color: exp.color, letterSpacing: "-0.5px" }}
                        >
                          {h.value}
                        </span>
                        <p className="text-caption text-xs">{h.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Images */}
                  {exp.images.length > 0 && (
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {exp.images.map((src, i) => (
                        <div
                          key={i}
                          className="relative aspect-[3/4] rounded-lg overflow-hidden border border-[#eceae4] bg-[rgba(28,28,28,0.02)]"
                        >
                          <Image
                            src={src}
                            alt={`${exp.org} – Dokumentasi ${i + 1}`}
                            fill
                            className="object-contain hover:scale-105 transition-transform duration-300"
                            sizes="(max-width: 768px) 30vw, 15vw"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Center dot */}
                <div
                  className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-[#eceae4] bg-[#f7f4ed] items-center justify-center top-6 z-10"
                  aria-hidden="true"
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: exp.color }}
                  />
                </div>

                {/* Empty spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
