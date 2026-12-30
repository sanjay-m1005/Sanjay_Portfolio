import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar, GraduationCap, MapPin, Award, Code2 } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import TiltCard from "./TiltCard";

export default function Education() {
  const { education } = PROFILE;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 40%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section id="education" ref={ref} className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#FDBA74]">
            ACADEMIC JOURNEY
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            My <span className="text-gradient-red-orange">Education</span>
          </h2>
        </motion.div>

        <div className="relative pl-9 sm:pl-14">
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute top-2 bottom-2 left-3.5 w-1 rounded-full bg-gradient-to-b from-[#EF4444] via-[#F97316] to-[#FDBA74] shadow-[0_0_22px_rgba(249,115,22,0.75)] sm:left-6"
          />

          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 240, damping: 18 }}
            className="absolute top-8 left-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#FDBA74] bg-[#2A0709] shadow-[0_0_24px_rgba(239,68,68,0.9)] sm:left-3"
          >
            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#F97316]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <TiltCard tiltMax={6} innerClassName="p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FB923C]/50 bg-[#F97316]/15 px-4 py-1.5 font-mono-code text-xs font-semibold text-[#FDBA74]">
                  <Calendar className="h-3.5 w-3.5" />
                  {education.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EF4444]/55 bg-[#DC2626]/25 px-3.5 py-1 text-xs font-semibold text-white">
                  <Award className="h-3.5 w-3.5 text-[#FDBA74]" />
                  Score: {education.score}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#EF4444]/55 bg-[#DC2626]/25 text-[#FDBA74] shadow-[0_0_22px_rgba(239,68,68,0.4)]">
                  <GraduationCap className="h-7 w-7" />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {education.degree}
                  </h3>
                  <div className="mt-4 space-y-2.5 text-sm sm:text-base">
                    <div className="flex items-center gap-2.5 text-white/90">
                      <Code2 className="h-4 w-4 shrink-0 text-[#F97316]" />
                      <span>{education.fullDegree}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-white/85">
                      <GraduationCap className="h-4 w-4 shrink-0 text-[#EF4444]" />
                      <span>{education.college}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-white/75">
                      <MapPin className="h-4 w-4 shrink-0 text-[#FDBA74]" />
                      <span>{education.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
