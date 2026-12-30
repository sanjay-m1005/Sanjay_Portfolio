import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useCapabilities } from "../hooks/useCapabilities";

export default function TiltCard({
  children,
  className = "",
  innerClassName = "",
  tiltMax = 8,
}) {
  const ref = useRef(null);
  const { isMobile, reducedMotion } = useCapabilities();
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });
  const enabled = !isMobile && !reducedMotion;

  const handleMove = (e) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setRotation({ x: (0.5 - py) * tiltMax * 2, y: (px - 0.5) * tiltMax * 2 });
    setGlow({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setRotation({ x: 0, y: 0 });
    setGlow((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={
        enabled
          ? { rotateX: rotation.x, rotateY: rotation.y }
          : { rotateX: 0, rotateY: 0 }
      }
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={
        enabled
          ? { transformStyle: "preserve-3d", perspective: 1000 }
          : undefined
      }
      className={`relative rounded-3xl p-[1px] bg-gradient-to-br from-[#EF4444]/80 via-[#F97316]/50 to-[#FB923C]/55 ${className}`}
    >
      <div
        className={`glass-card relative h-full w-full overflow-hidden rounded-[calc(1.5rem-1px)] ${innerClassName}`}
      >
        {enabled && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: glow.active ? 1 : 0,
              background: `radial-gradient(340px circle at ${glow.x}% ${glow.y}%, rgba(251, 146, 60, 0.22), transparent 70%)`,
            }}
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </motion.div>
  );
}
