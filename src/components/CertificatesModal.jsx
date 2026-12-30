import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Calendar, Clock, X } from "lucide-react";
import { CERTIFICATE_CATEGORIES, CERTIFICATES } from "../data/portfolio";
import TiltCard from "./TiltCard";

export function CertificatesSection({ onOpenModal }) {
  return (
    <section id="certificates" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#FDBA74]">
            CREDENTIALS & HONORS
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Achievements & <span className="text-gradient-red-orange">Certificates</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-white/75">
            Certificate names listed below — files and verification links will be uploaded soon.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {CERTIFICATES.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex"
            >
              <TiltCard className="w-full" innerClassName="p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#FB923C]/50 bg-gradient-to-br from-[#EF4444]/30 to-[#F97316]/25 text-[#FDBA74]">
                      <Award className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#EF4444]/45 bg-[#DC2626]/20 px-2.5 py-0.5 font-mono-code text-[10px] text-[#FDBA74]">
                      {cert.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-mono-code text-xs text-[#FDBA74]">
                    {cert.subtitle}
                  </p>
                  <p className="mt-1 text-xs text-white/70">{cert.issuer}</p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <span className="inline-flex items-center gap-1 font-mono-code text-[11px] text-white/75">
                    <Calendar className="h-3 w-3 text-[#F97316]" />
                    {cert.date}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#FB923C]/35 bg-[#2A0709]/80 px-2.5 py-0.5 font-mono-code text-[10px] text-[#FDBA74]">
                    <Clock className="h-2.5 w-2.5 text-[#F97316]" />
                    File Coming Soon
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={onOpenModal}
            className="btn-outline-orange inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs"
          >
            <Award className="h-4 w-4 text-[#FDBA74]" />
            <span>Open Full Certificates View</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default function CertificatesModal({ isOpen, onClose }) {
  const [category, setCategory] = useState("All");
  const filtered =
    category === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === category);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-lg sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Achievements and Certificates"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#F97316]/50 shadow-[0_0_60px_rgba(239,68,68,0.4)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#2A0709]/92 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#FB923C]/50 bg-[#DC2626]/25 text-[#FDBA74]">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                    Achievements &{" "}
                    <span className="text-gradient-red-orange">Certificates</span>
                  </h2>
                  <p className="font-mono-code text-xs text-white/70">
                    {CERTIFICATES.length} Credentials • Files & verify links coming soon
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificates modal"
                className="rounded-xl border border-white/15 bg-white/5 p-2 text-white/80 transition hover:border-[#FDBA74] hover:text-[#FDBA74]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#2A0709]/80 px-5 py-3 sm:px-7">
              {CERTIFICATE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    category === cat
                      ? "bg-gradient-to-r from-[#DC2626] via-[#EA580C] to-[#F97316] text-white shadow-[0_0_16px_rgba(249,115,22,0.45)]"
                      : "border border-white/10 bg-white/5 text-white/75 hover:border-[#FDBA74]/50 hover:text-[#FDBA74]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              <div className="grid gap-5 md:grid-cols-2">
                {filtered.map((cert, index) => (
                  <motion.div
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: index * 0.04 }}
                    className="flex"
                  >
                    <TiltCard
                      className="w-full"
                      innerClassName="p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex h-36 w-full flex-col items-center justify-center rounded-2xl border border-[#F97316]/35 bg-gradient-to-br from-[#DC2626]/28 via-[#2A0709] to-[#F97316]/22 p-4 text-center">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FB923C]/55 bg-[#2A0709]/90 text-[#FDBA74]">
                            <Award className="h-6 w-6" />
                          </div>
                          <span className="mt-2.5 font-mono-code text-[11px] font-semibold text-[#FDBA74]">
                            {cert.category}
                          </span>
                          <span className="mt-1 inline-flex items-center gap-1 text-[10px] text-white/65">
                            <Clock className="h-3 w-3 text-[#F97316]" />
                            Certificate copy will be added soon
                          </span>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full border border-[#EF4444]/45 bg-[#DC2626]/20 px-2.5 py-0.5 font-mono-code text-[10px] font-semibold text-[#FDBA74]">
                            {cert.issuer}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono-code text-[10px] text-white/70">
                            <Calendar className="h-3 w-3 text-[#F97316]" />
                            {cert.date}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-base font-bold text-white sm:text-lg">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-xs text-white/75">{cert.subtitle}</p>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
