import { motion } from "framer-motion";
import { Award, Code2 } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import TiltCard from "./TiltCard";

export default function Training({ onOpenCertificates }) {
  const { training } = PROFILE;

  return (
    <section id="training" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-8 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#FDBA74]">
            LEARNING JOURNEY
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
            Professional <span className="text-gradient-red-orange">Training</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <TiltCard tiltMax={6} innerClassName="p-6 sm:p-7">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FB923C]/50 bg-[#DC2626]/25 text-[#FDBA74]">
                  <Code2 className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[#FDBA74]">
                    {training.subtitle} • {training.organization}
                  </span>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-white">
                    {training.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                    {training.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {training.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[#F97316]/35 bg-[#2A0709]/80 px-2.5 py-0.5 font-mono-code text-[10px] text-[#FDBA74]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenCertificates}
                className="btn-outline-orange inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs"
              >
                <Award className="h-3.5 w-3.5 text-[#FDBA74]" />
                <span>View Certificates</span>
              </button>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
