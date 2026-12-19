import { motion } from "framer-motion";

/**
 * Ambient Midnight Pro Liquid Glass background with subtle indigo/cyan glows and dot matrix texture.
 */
const LiquidBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
    >
      {/* Subtle radial top wash */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{ background: "var(--glow-wash)" }}
      />

      {/* Primary Indigo / Violet Glow */}
      <motion.div
        animate={{
          x: [0, 28, -16, 0],
          y: [0, -22, 16, 0],
          scale: [1, 1.05, 0.97, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 -left-28 h-[420px] w-[420px] md:h-[580px] md:w-[580px] rounded-full blur-[110px]"
        style={{ background: "var(--glow-primary)" }}
      />

      {/* Secondary Cyan Glow */}
      <motion.div
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 26, -16, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 -right-32 h-[380px] w-[380px] md:h-[520px] md:w-[520px] rounded-full blur-[115px]"
        style={{ background: "var(--glow-secondary)" }}
      />

      {/* Lower Ambient Indigo / Cyan Glow */}
      <motion.div
        animate={{
          x: [0, 22, -18, 0],
          y: [0, -18, 22, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-36 left-1/4 h-[360px] w-[360px] md:h-[480px] md:w-[480px] rounded-full blur-[120px]"
        style={{ background: "var(--glow-tertiary)" }}
      />

      {/* Ultra-subtle dot matrix texture */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(var(--dot-color) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
};

export default LiquidBackground;
