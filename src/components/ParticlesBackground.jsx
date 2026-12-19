import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import Particles from "./Particles";

// Theme-matched colors pulled verbatim from src/index.css CSS variables
const DARK_PARTICLE_COLORS = ["#818CF8", "#22D3EE", "#F8FAFC", "#A1A1AA"];
const LIGHT_PARTICLE_COLORS = ["#6366F1", "#0891B2", "#818CF8", "#22D3EE"];

const MOBILE_QUERY = "(max-width: 767px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeMediaQuery = (mq, listener) => {
  if (mq.addEventListener) {
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }
  mq.addListener(listener);
  return () => mq.removeListener(listener);
};

/**
 * Fixed full-viewport interactive Particles background matched to the
 * active Midnight Pro Liquid Glass theme. Falls back to a static gradient
 * when prefers-reduced-motion is enabled and lowers density on mobile.
 */
const ParticlesBackground = () => {
  const { isDarkMode } = useTheme();

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(MOBILE_QUERY).matches : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia(REDUCED_MOTION_QUERY).matches
      : false
  );

  useEffect(() => {
    const mobileMq = window.matchMedia(MOBILE_QUERY);
    const motionMq = window.matchMedia(REDUCED_MOTION_QUERY);

    const handleMobileChange = (e) => setIsMobile(e.matches);
    const handleMotionChange = (e) => setPrefersReducedMotion(e.matches);

    const cleanupMobile = subscribeMediaQuery(mobileMq, handleMobileChange);
    const cleanupMotion = subscribeMediaQuery(motionMq, handleMotionChange);

    return () => {
      cleanupMobile();
      cleanupMotion();
    };
  }, []);

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background: isDarkMode
            ? "radial-gradient(ellipse 70% 55% at 20% 15%, rgba(129, 140, 248, 0.16), transparent 65%), radial-gradient(ellipse 65% 50% at 85% 75%, rgba(34, 211, 238, 0.12), transparent 65%), #080D1A"
            : "radial-gradient(ellipse 70% 55% at 20% 15%, rgba(99, 102, 241, 0.12), transparent 65%), radial-gradient(ellipse 65% 50% at 85% 75%, rgba(8, 145, 178, 0.1), transparent 65%), #F8FAFF",
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      <Particles
        particleColors={isDarkMode ? DARK_PARTICLE_COLORS : LIGHT_PARTICLE_COLORS}
        particleCount={isMobile ? 80 : 200}
        particleSpread={10}
        speed={0.1}
        moveParticlesOnHover={true}
        particleHoverFactor={1.4}
        alphaParticles={true}
        particleBaseSize={100}
        sizeRandomness={1}
        disableRotation={false}
        glow={isDarkMode ? 0.45 : 0.25}
        twinkle={0.25}
        opacity={isDarkMode ? 0.72 : 0.52}
        lightMode={!isDarkMode}
        clickBurst={false}
      />
    </div>
  );
};

export default ParticlesBackground;
