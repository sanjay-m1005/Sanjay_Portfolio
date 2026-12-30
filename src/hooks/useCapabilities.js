import { useEffect, useState } from "react";

function detectWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

export function useCapabilities() {
  const [state, setState] = useState({
    webgl: false,
    isMobile: false,
    reducedMotion: false,
    ready: false,
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const webgl = detectWebGL();

    const update = () => {
      setState({
        webgl,
        isMobile: mobileQuery.matches,
        reducedMotion: motionQuery.matches,
        ready: true,
      });
    };

    update();
    mobileQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);
    return () => {
      mobileQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  return state;
}
