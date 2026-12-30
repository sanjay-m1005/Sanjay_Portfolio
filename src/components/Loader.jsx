import { useEffect } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../data/portfolio";

export default function Loader({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 1250);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="portfolio-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6"
      style={{
        background:
          "linear-gradient(145deg, #2A0709 0%, #560F12 45%, #7A210F 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute h-60 w-60 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #EF4444 0%, #F97316 55%, transparent 80%)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FB923C]/60 bg-[#2A0709]/85 shadow-[0_0_32px_rgba(239,68,68,0.6)]"
        >
          <span className="font-display text-3xl font-bold text-gradient-red-orange">
            {PROFILE.initial}
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.35 }}
          className="mt-4 font-display text-2xl font-bold tracking-wider text-white"
        >
          {PROFILE.name.toUpperCase()}
        </motion.div>
        <div className="mt-4 h-1 w-44 overflow-hidden rounded-full bg-white/15">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "120%" }}
            transition={{ duration: 1.05, ease: "easeInOut" }}
            className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#EF4444] via-[#F97316] to-[#FDBA74]"
          />
        </div>
      </div>
    </motion.div>
  );
}
