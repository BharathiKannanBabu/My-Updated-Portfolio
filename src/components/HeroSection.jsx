import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import heroImage from "../assets/heroImage.png";
import resume from "../assets/files/Bharathi_Kannan_MERN_Stack_Developer_Resume.pdf";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/BharathiKannanBabu",
    icon: Github,
    external: true,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/bharathi-kannan-b-121b45249/",
    icon: Linkedin,
    external: true,
  },
  {
    name: "Email",
    href: "mailto:bbharathikannan2055@gmail.com",
    icon: Mail,
    external: false,
  },
];

/**
 * Apple Liquid Glass Hero Section with animated typography, CTA buttons, and layered profile card.
 */
const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 pt-28 pb-20 overflow-hidden"
    >
      {/* Subtle floating glass orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -12, 0], x: [0, 6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:block absolute top-32 left-[8%] h-20 w-20 rounded-full liquid-glass opacity-45 pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 14, 0], x: [0, -8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:block absolute bottom-28 right-[7%] h-14 w-14 rounded-2xl rotate-12 liquid-glass opacity-40 pointer-events-none"
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full liquid-glass-pill text-xs sm:text-sm font-medium text-heading/90"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-secondary opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-secondary" />
              </span>
              <span>
                Full Stack &amp; MERN Stack Developer • 3+ Years Experience
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-heading"
            >
              Hi, I&apos;m{" "}
              <span className="liquid-text-gradient block sm:inline">
                Bharathi Kannan
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-xl sm:text-2xl font-semibold text-primary min-h-[2rem]"
            >
              <Typewriter
                words={[
                  "Full Stack Developer",
                  "MERN Stack Developer",
                  "Web Developer",
                  "Application Developer",
                  "Software Developer",
                ]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={75}
                deleteSpeed={45}
                delaySpeed={1600}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-base sm:text-lg text-body max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              I&apos;m a{" "}
              <strong className="text-heading font-semibold">
                Full Stack Developer
              </strong>{" "}
              specializing in the{" "}
              <strong className="text-heading font-semibold">
                MERN stack
              </strong>{" "}
              — MongoDB, Express.js, React, and Node.js. With{" "}
              <strong className="text-heading font-semibold">
                3+ years of hands-on experience
              </strong>
              , I build modern, scalable web applications with responsive user
              interfaces, robust REST APIs, secure authentication, and efficient
              database solutions.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a href="#projects" className="liquid-btn-primary">
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={resume}
                download="Bharathi_Kannan_MERN_Stack_Developer_Resume.pdf"
                className="liquid-btn-glass"
              >
                <Download className="h-4 w-4 text-primary" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pt-2 flex items-center justify-center lg:justify-start gap-3"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground mr-1">
                Connect
              </span>
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    aria-label={social.name}
                    title={social.name}
                    whileHover={{ y: -2, scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full liquid-glass-pill text-heading/85 hover:text-primary hover:border-primary/40 transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Layered Glass Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-[290px] sm:w-[340px]">
              {/* Subtle ambient glow behind frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.5rem] blur-2xl opacity-80"
                style={{ background: "var(--hero-frame-glow)" }}
              />

              {/* Main Glass Frame */}
              <div className="relative liquid-glass-elevated rounded-[2rem] p-3">
                <div className="relative h-[340px] sm:h-[400px] w-full overflow-hidden rounded-[1.5rem] bg-secondary">
                  <img
                    src={heroImage}
                    alt="Bharathi Kannan — Full Stack Developer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: "var(--image-overlay)" }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
      >
        <span className="text-[11px] font-medium uppercase tracking-widest">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-primary" />
        </motion.span>
      </motion.a>
    </section>
  );
};

export default HeroSection;
