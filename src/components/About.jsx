import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, GraduationCap, MapPin, Sparkles, User } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import TiltCard from "./TiltCard";

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#FDBA74]">
            INTRODUCTION
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            About <span className="text-gradient-red-orange">Me</span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="mx-auto w-full max-w-sm lg:col-span-5"
          >
            <TiltCard tiltMax={10} innerClassName="p-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#FB923C]/40 bg-[#2A0709]">
                {imgError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center text-white/75">
                    <User className="h-16 w-16 text-[#FDBA74]" />
                    <span className="mt-2 font-mono-code text-xs">{PROFILE.name}</span>
                  </div>
                ) : (
                  <img
                    src={PROFILE.profileImage}
                    onError={() => setImgError(true)}
                    loading="lazy"
                    alt={`${PROFILE.name} portrait`}
                    className="h-full w-full object-cover object-top"
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#240608] via-[#240608]/75 to-transparent p-4">
                  <div className="font-display text-lg font-bold text-white">
                    {PROFILE.name}
                  </div>
                  <div className="font-mono-code text-xs text-[#FDBA74]">
                    {PROFILE.role}
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-5 lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                {PROFILE.aboutSummary}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#EF4444]/40 bg-[#2A0709]/70 p-4">
                  <div className="flex items-center gap-2 font-mono-code text-xs text-[#FDBA74]">
                    <GraduationCap className="h-4 w-4 text-[#F97316]" />
                    Education
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-white">
                    {PROFILE.education.degree}
                  </div>
                  <div className="mt-0.5 text-xs text-white/75">
                    {PROFILE.education.duration} • {PROFILE.education.score}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#F97316]/40 bg-[#2A0709]/70 p-4">
                  <div className="flex items-center gap-2 font-mono-code text-xs text-[#FDBA74]">
                    <Building2 className="h-4 w-4 text-[#EF4444]" />
                    Institution
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-white">
                    {PROFILE.education.college}
                  </div>
                  <div className="mt-0.5 text-xs text-white/75">
                    {PROFILE.education.location}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#EF4444]/40 bg-[#2A0709]/70 p-4 sm:col-span-2">
                  <div className="flex items-center gap-2 font-mono-code text-xs text-[#FDBA74]">
                    <MapPin className="h-4 w-4 text-[#F97316]" />
                    Location & Focus
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-white">
                    {PROFILE.location} — Focused on C#, ASP.NET Core, EF Core, SQL Server & React.js
                  </div>
                </div>

                <div className="rounded-2xl border border-[#F97316]/35 bg-[#2A0709]/65 p-4 sm:col-span-2">
                  <div className="flex items-center gap-2 font-mono-code text-xs text-[#FDBA74]">
                    <Sparkles className="h-4 w-4 text-[#FB923C]" />
                    Soft Skills
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {PROFILE.softSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#FB923C]/40 bg-[#DC2626]/20 px-3 py-1 text-xs font-medium text-white/90"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
