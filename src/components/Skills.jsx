import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { SKILLS } from "../data/portfolio";
import { useCapabilities } from "../hooks/useCapabilities";
import ErrorBoundary from "./ErrorBoundary";

const SkillsSphere3D = lazy(() => import("./SkillsSphere3D"));

function SkillsFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[#F97316]/35 bg-[#2A0709]/70 p-6 text-center">
      <div className="font-mono-code text-xs text-[#FDBA74]">
        Interactive Tech Stack Overview
      </div>
    </div>
  );
}

export default function Skills() {
  const { webgl, isMobile, reducedMotion, ready } = useCapabilities();
  const show3D = ready && webgl && !reducedMotion;

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#FDBA74]">
            TECHNICAL EXPERTISE
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            My <span className="text-gradient-red-orange">Skills</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/80 sm:text-base">
            Drag to rotate the 3D sphere or explore technologies across Frontend, .NET Backend, SQL Server & Tools.
          </p>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative h-[320px] w-full overflow-hidden rounded-3xl sm:h-[420px]">
              {show3D ? (
                <ErrorBoundary fallback={<SkillsFallback />}>
                  <Suspense fallback={<SkillsFallback />}>
                    <SkillsSphere3D isMobile={isMobile} />
                  </Suspense>
                </ErrorBoundary>
              ) : (
                <SkillsFallback />
              )}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[#FB923C]/45 bg-[#2A0709]/85 px-3 py-1 font-mono-code text-[10px] text-[#FDBA74]">
                Drag to Rotate 3D Sphere
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="grid gap-3 sm:grid-cols-2 lg:col-span-7"
          >
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="glass-card flex items-center justify-between rounded-2xl px-4 py-3 transition hover:border-[#FDBA74]/70"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: skill.color,
                      boxShadow: `0 0 12px ${skill.color}`,
                    }}
                  />
                  <span className="font-display text-sm font-semibold text-white">
                    {skill.name}
                  </span>
                </div>
                <span className="rounded-full border border-[#EF4444]/45 bg-[#DC2626]/20 px-2.5 py-0.5 font-mono-code text-[10px] text-[#FDBA74]">
                  {skill.category}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
