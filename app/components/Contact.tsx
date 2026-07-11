"use client";

import { useRef, useEffect } from "react";

export default function Contact() {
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-py bg-white/40"
      aria-labelledby="contact-heading"
    >
      <div className="section-container">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <span className="section-label">Contact</span>
          <h2 id="contact-heading" className="heading-section mt-2">
            Get in Touch
          </h2>
          <p className="text-body-lg max-w-xl mx-auto mt-4">
            Terbuka untuk kesempatan diskusi, kolaborasi, maupun tawaran profesional.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12 max-w-4xl mx-auto">
          {/* Direct Contact */}
          <div className="flex-1 reveal reveal-delay-1 space-y-8">
            <div>
              <h3 className="font-semibold text-lg text-[#1c1c1c] mb-2">Direct Contact</h3>
              <p className="text-body mb-6 text-sm">
                Hubungi saya secara langsung melalui email atau media sosial.
              </p>
              
              <div className="space-y-4">
                <a
                  href="mailto:myria.masayu@gmail.com"
                  className="flex items-center gap-4 card card-hover p-4 group"
                  aria-label="Email Myria Masayu"
                >
                  <div className="w-10 h-10 rounded-full bg-[#fcfbf8] border border-[#eceae4] flex items-center justify-center text-[#1c1c1c] group-hover:scale-110 transition-transform">
                    <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383-4.758 2.855L15 11.114v-5.73zm-.034 6.878L9.271 8.82 8 9.583 6.728 8.82l-5.694 3.44A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.739zM1 11.114l4.758-2.876L1 5.383v5.73z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#5f5f5d] uppercase tracking-wider mb-0.5">Email</p>
                    <p className="text-[#1c1c1c] font-medium">myria.masayu@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/myria.masayu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 card card-hover p-4 group"
                  aria-label="Instagram Myria Masayu"
                >
                  <div className="w-10 h-10 rounded-full bg-[#fcfbf8] border border-[#eceae4] flex items-center justify-center text-[#1c1c1c] group-hover:scale-110 transition-transform">
                    <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#5f5f5d] uppercase tracking-wider mb-0.5">Instagram</p>
                    <p className="text-[#1c1c1c] font-medium">@myria.masayu</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="flex-1 reveal reveal-delay-2">
            <div className="card h-full">
              <h3 className="font-semibold text-lg text-[#1c1c1c] mb-6">Send a Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#1c1c1c] mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#1c1c1c] mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#1c1c1c] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="form-input resize-y min-h-[100px]"
                    placeholder="Hi Myria, I would like to discuss..."
                    required
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center mt-2">
                  Send Message
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="ml-1" aria-hidden="true">
                    <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 1.499 6.636 10.07Zm-1.89-1.24L9.043 3.655 1.5 8.163l3.246.666Z"/>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
