"use client";

import { useRef, useEffect } from "react";

const expertise = [
  { icon: "📋", label: "Document Management" },
  { icon: "📊", label: "Data Administration" },
  { icon: "🏛️", label: "Public Administration" },
  { icon: "🔄", label: "SOP Development" },
  { icon: "📈", label: "Business Process" },
  { icon: "🤝", label: "Client Relations" },
];

const coreValues = [
  { icon: "🔍", label: "Meticulous", desc: "Detail-oriented dalam setiap pekerjaan" },
  { icon: "💬", label: "Communicative", desc: "Komunikasi efektif lintas divisi" },
  { icon: "🔄", label: "Adaptable", desc: "Cepat beradaptasi dengan lingkungan baru" },
  { icon: "⏰", label: "Time Management", desc: "Prioritas tugas dan efisiensi waktu" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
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
      id="about"
      ref={sectionRef}
      className="section-py bg-[#f0f1f3]"
      aria-labelledby="about-heading"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 reveal">
          <span className="section-label">About Me</span>
          <h2 id="about-heading" className="heading-section mt-2">
            Siapa Saya?
          </h2>
          <p className="text-body-lg max-w-2xl mx-auto mt-4">
            Profesional muda dengan dedikasi tinggi dalam bidang administrasi dan pengelolaan sumber daya manusia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Profile Card */}
          <div className="reveal">
            <div className="card card-hover p-6 md:p-8 h-full">
              {/* Profile header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#DCA8A8] flex items-center justify-center text-white font-semibold text-lg flex-shrink-0">
                  M
                </div>
                <div>
                  <h3 className="font-semibold text-[#1c1c1c] text-lg leading-tight">
                    Myria Masayu Setyaningtyas, S.A.P.
                  </h3>
                  <p className="text-caption mt-0.5">Administrative &amp; HR Specialist</p>
                </div>
              </div>

              <p className="text-body leading-relaxed mb-4">
                Lulusan Sarjana Administrasi Publik Universitas Nasional dengan predikat{" "}
                <strong className="text-[#1c1c1c] font-semibold">
                  Cumlaude (IPK 3.87/4.00)
                </strong>
                .
              </p>
              <p className="text-body leading-relaxed mb-4">
                Memiliki pengalaman magang di{" "}
                <span className="font-medium text-[#1c1c1c]">Kementerian Dalam Negeri</span> dan{" "}
                <span className="font-medium text-[#1c1c1c]">Kementerian Pekerjaan Umum</span>,
                serta pengalaman profesional sebagai Owner Representative di Ferista Studio.
              </p>
              <p className="text-body leading-relaxed">
                Berkomitmen untuk memberikan kontribusi terbaik dalam pengelolaan administrasi, sumber daya manusia, dan manajemen data secara profesional.
              </p>

              {/* Divider */}
              <div className="border-t border-[#eceae4] my-6" />

              {/* Quick Facts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Education", value: "S.A.P. – UNAS" },
                  { label: "GPA", value: "3.87 / 4.00 ✨" },
                  { label: "Email", value: "myria.masayu@gmail.com" },
                  { label: "Location", value: "Indonesia" },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-caption font-medium text-[#1c1c1c] opacity-50 uppercase tracking-wide text-xs">
                      {item.label}
                    </p>
                    <p className="text-sm text-[#1c1c1c] mt-0.5 truncate">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Expertise & Values */}
          <div className="flex flex-col gap-6">
            {/* Expertise */}
            <div className="reveal reveal-delay-1">
              <div className="card">
                <h3 className="font-semibold text-[#1c1c1c] mb-4 flex items-center gap-2">
                  <span>💼</span> Area of Expertise
                </h3>
                <div className="flex flex-wrap gap-2">
                  {expertise.map((item) => (
                    <span key={item.label} className="skill-pill">
                      <span>{item.icon}</span>
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Values */}
            <div className="reveal reveal-delay-2">
              <div className="card">
                <h3 className="font-semibold text-[#1c1c1c] mb-4 flex items-center gap-2">
                  <span>⭐</span> Core Values
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {coreValues.map((val) => (
                    <div
                      key={val.label}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-[rgba(28,28,28,0.04)] transition-colors"
                    >
                      <span className="text-lg leading-none mt-0.5">{val.icon}</span>
                      <div>
                        <p className="text-sm font-medium text-[#1c1c1c]">
                          {val.label}
                        </p>
                        <p className="text-caption mt-0.5">{val.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
