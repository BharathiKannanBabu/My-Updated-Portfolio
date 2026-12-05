import { ArrowLeft, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import LiquidBackground from "../components/LiquidBackground";

const Success = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background text-foreground px-4 overflow-hidden">
      <LiquidBackground />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-md w-full liquid-glass-elevated rounded-3xl p-8 sm:p-10 text-center"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
          <CheckCircle className="w-9 h-9" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold mb-3">
          Message Sent <span className="liquid-text-gradient">Successfully!</span>
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground mb-8 leading-relaxed">
          Thank you for reaching out! I&apos;ll review your message and get back
          to you as soon as possible.
        </p>

        <Link to="/" className="liquid-btn-primary w-full justify-center">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home Page</span>
        </Link>
      </motion.div>
    </section>
  );
};

export default Success;
