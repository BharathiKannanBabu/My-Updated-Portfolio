import { motion } from "framer-motion";

/**
 * Ambient Apple Liquid Glass background with soft gradient orbs and subtle depth grid.
 */
const LiquidBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
    >
      {/* Subtle radial top wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,rgba(99,102,241,0.16),transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,rgba(124,58,237,0.22),transparent)]" />

      {/* Primary Indigo / Violet Orb */}
      <motion.div
        animate={{
          x: [0, 36, -20, 0],
          y: [0, -28, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-28 -left-24 h-[420px] w-[420px] md:h-[560px] md:w-[560px] rounded-full blur-[110px] opacity-45 dark:opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.55) 0%, rgba(168,85,247,0.25) 55%, transparent 75%)",
        }}
      />

      {/* Secondary Cyan / Blue Orb */}
      <motion.div
        animate={{
          x: [0, -40, 24, 0],
          y: [0, 32, -18, 0],
          scale: [1, 0.94, 1.07, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 -right-28 h-[380px] w-[380px] md:h-[520px] md:w-[520px] rounded-full blur-[115px] opacity-40 dark:opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.48) 0%, rgba(59,130,246,0.22) 55%, transparent 75%)",
        }}
      />

      {/* Lower Ambient Purple / Rose Orb */}
      <motion.div
        animate={{
          x: [0, 28, -24, 0],
          y: [0, -24, 28, 0],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-32 left-1/4 h-[360px] w-[360px] md:h-[480px] md:w-[480px] rounded-full blur-[120px] opacity-30 dark:opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(56,189,248,0.2) 60%, transparent 78%)",
        }}
      />

      {/* Ultra-subtle dot matrix texture */}
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
};

export default LiquidBackground;
