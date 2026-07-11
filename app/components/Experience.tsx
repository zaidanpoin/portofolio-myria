"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";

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
      "Merancang Peta Proses Bisnis BPSDM Tahun 2026",
      "Menyusun surat resmi, kelengkapan administrasi rapat, serta dokumentasi kegiatan lintas kementerian/lembaga dan pemerintah daerah",
      "Melakukan inventarisasi dokumen kerja sama daerah Jabodetabekpunjur (±100 surat dinas) dan mengelola arsip digital maupun fisik",
    ],
    images: ["/images/pu1.jpeg?v=2", "/images/pu2.jpeg?v=2", "/images/pu3.png?v=2"],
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
  const [activeImage, setActiveImage] = useState<string | null>(null);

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

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (activeImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeImage]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-py"
      aria-labelledby="experience-heading"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14 reveal">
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

          {/* Vertical line – mobile */}
          <div
            className="md:hidden absolute left-4 top-0 bottom-0 w-px bg-[#eceae4]"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-8 sm:gap-10">
            {experiences.map((exp, idx) => (
              <div
                key={exp.id}
                className={`reveal reveal-delay-${((idx + 1) as 1 | 2 | 3)} relative flex flex-col md:flex-row gap-4 sm:gap-6 md:items-start ${
                  idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Mobile timeline dot */}
                <div
                  className="md:hidden absolute left-2.5 top-6 w-3 h-3 rounded-full border-2 border-[#eceae4] bg-[#f7f4ed] z-10 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: exp.color }}
                  />
                </div>

                {/* Content card */}
                <div
                  className={`flex-1 card card-hover ml-8 md:ml-0 ${
                    idx % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  }`}
                >
                  {/* Card Header — stacks vertically on mobile */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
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
                      <div className="min-w-0">
                        <h3 className="font-semibold text-[#1c1c1c] text-sm sm:text-base leading-tight">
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
                    <span className="text-caption text-xs bg-[rgba(28,28,28,0.04)] px-2.5 py-1 rounded-full border border-[#eceae4] flex-shrink-0 self-start">
                      {exp.period}
                    </span>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2 mb-5" role="list">
                    {exp.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-body text-xs sm:text-sm">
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
                          className="text-base sm:text-lg font-semibold"
                          style={{ color: exp.color, letterSpacing: "-0.5px" }}
                        >
                          {h.value}
                        </span>
                        <p className="text-caption text-xs">{h.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Images — 2 cols on mobile, 3 on sm+ */}
                  {exp.images.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {exp.images.map((src, i) => (
                        <div
                          key={i}
                          className={`relative aspect-[4/3] rounded-lg overflow-hidden border border-[#eceae4] bg-[rgba(28,28,28,0.02)] cursor-pointer ${
                            i === 2 ? "col-span-2 sm:col-span-1" : ""
                          }`}
                          onClick={() => setActiveImage(src)}
                        >
                          <img
                            src={src}
                            alt={`${exp.org} – Dokumentasi ${i + 1}`}
                            className={`w-full h-full object-cover hover:scale-105 transition-transform duration-300 ${
                              src.includes("pu3.png") ? "object-top" : ""
                            }`}
                            loading="lazy"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Center dot — desktop */}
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

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1c1c]/90 backdrop-blur-sm p-4 sm:p-6 cursor-pointer"
          onClick={() => setActiveImage(null)}
          style={{ paddingTop: "env(safe-area-inset-top, 16px)" }}
        >
          <div className="relative max-w-4xl max-h-[85vh] w-full h-full flex items-center justify-center">
            <button
              className="absolute top-2 right-2 sm:top-4 sm:right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white text-2xl font-light hover:bg-white/20 z-50 cursor-pointer transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImage(null);
              }}
              aria-label="Close lightbox"
            >
              &times;
            </button>
            <div className="relative w-full h-full max-h-[80vh] flex items-center justify-center">
              <img
                src={activeImage}
                alt="Dokumentasi Full"
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
