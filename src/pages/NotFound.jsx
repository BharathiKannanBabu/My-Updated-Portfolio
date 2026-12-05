import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import LiquidBackground from "../components/LiquidBackground";

const NotFound = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background text-foreground px-4 overflow-hidden">
      <LiquidBackground />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-md w-full liquid-glass-elevated rounded-3xl p-8 sm:p-10 text-center"
      >
        <h1 className="text-6xl font-extrabold mb-3 liquid-text-gradient">
          404
        </h1>
        <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
        <p className="text-sm sm:text-base text-muted-foreground mb-8 leading-relaxed">
          Oops! The page you&apos;re looking for doesn&apos;t exist or has been
          moved.
        </p>

        <Link to="/" className="liquid-btn-primary w-full justify-center">
          <ArrowLeft className="h-4 w-4" />
          <span>Go Back Home</span>
        </Link>
      </motion.div>
    </section>
  );
};

export default NotFound;
