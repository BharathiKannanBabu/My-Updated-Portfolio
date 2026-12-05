import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { name: "Home", href: "#hero", id: "hero" },
  { name: "About", href: "#about", id: "about" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Contact", href: "#contact", id: "contact" },
];

const sectionIds = navItems.map((item) => item.id);

/**
 * Floating Apple Liquid Glass navigation bar with shared-layout active capsule,
 * rAF-throttled scroll tracking, hover/tap micro-interactions, and staggered mobile drawer.
 */
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(() => {
    if (typeof window === "undefined") return "hero";
    const hashId = window.location.hash.replace("#", "");
    return sectionIds.includes(hashId) ? hashId : "hero";
  });

  const isClickScrollingRef = useRef(false);
  const clickScrollTimerRef = useRef(null);

  const lockScrollDetection = useCallback((duration = 800) => {
    isClickScrollingRef.current = true;
    if (clickScrollTimerRef.current) {
      clearTimeout(clickScrollTimerRef.current);
    }
    clickScrollTimerRef.current = setTimeout(() => {
      isClickScrollingRef.current = false;
    }, duration);
  }, []);

  const detectActiveSection = useCallback(() => {
    const scrollBottom = window.innerHeight + window.scrollY;
    const docHeight = document.documentElement.scrollHeight;

    if (docHeight - scrollBottom <= 40) {
      const lastId = sectionIds[sectionIds.length - 1];
      setActiveSection((prev) => (prev === lastId ? prev : lastId));
      return;
    }

    const triggerY = Math.min(window.innerHeight * 0.35, 260);
    let currentId = sectionIds[0];

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= triggerY) {
        currentId = id;
      }
    }

    setActiveSection((prev) => (prev === currentId ? prev : currentId));
  }, []);

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const scrolled = window.scrollY > 20;
        setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));

        if (!isClickScrollingRef.current) {
          detectActiveSection();
        }
      });
    };

    const handleHashChange = () => {
      const hashId = window.location.hash.replace("#", "");
      if (hashId && sectionIds.includes(hashId)) {
        lockScrollDetection(750);
        setActiveSection(hashId);
      } else {
        detectActiveSection();
      }
    };

    // Initial state sync: preserve valid hash on refresh, otherwise detect from scroll
    const initialHash = window.location.hash.replace("#", "");
    setIsScrolled(window.scrollY > 20);
    if (initialHash && sectionIds.includes(initialHash)) {
      lockScrollDetection(750);
      setActiveSection(initialHash);
    } else {
      detectActiveSection();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (clickScrollTimerRef.current) clearTimeout(clickScrollTimerRef.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [detectActiveSection, lockScrollDetection]);

  useEffect(() => {
    if (!isMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleNavClick = (id, closeMobile = false) => {
    lockScrollDetection(800);
    setActiveSection(id);
    if (closeMobile) {
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-3 sm:pt-4 pointer-events-none">
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-black/25 dark:bg-black/45 backdrop-blur-[2px] md:hidden pointer-events-auto"
          />
        )}
      </AnimatePresence>

      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary Navigation"
        className={cn(
          "relative z-10 mx-auto max-w-5xl rounded-full pointer-events-auto",
          "transition-[background-color,box-shadow,border-color] duration-300",
          "flex items-center justify-between px-4 sm:px-6 py-2.5",
          isScrolled ? "liquid-glass-elevated" : "liquid-glass"
        )}
      >
        {/* Brand Logo */}
        <motion.a
          href="#hero"
          onClick={() => handleNavClick("hero")}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full pr-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 text-xs font-bold text-white shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-200">
            BK
          </span>
          <span className="text-sm sm:text-base font-bold tracking-tight text-foreground">
            Bharathi <span className="liquid-text-gradient">Kannan</span>
          </span>
        </motion.a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <motion.a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className={cn(
                  "relative isolate px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-foreground/[0.05] dark:hover:bg-white/[0.06]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                      mass: 0.85,
                    }}
                    className="absolute inset-0 z-0 rounded-full liquid-nav-active pointer-events-none"
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </motion.a>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full liquid-glass-pill text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <X size={18} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <Menu size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 md:hidden mt-3 mx-auto max-w-md rounded-3xl liquid-glass-elevated p-4 pointer-events-auto"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavClick(item.id, true)}
                    className={cn(
                      "px-4 py-3 rounded-2xl text-base font-medium transition-colors duration-200 flex items-center justify-between",
                      isActive
                        ? "liquid-nav-active text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
                    )}
                  >
                    <span>{item.name}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(99,102,241,0.7)]" />
                    )}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
