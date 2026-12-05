import { useEffect, useRef, useState } from "react";
import {
  Award,
  Briefcase,
  Code,
  Download,
  GraduationCap,
  Send,
  User,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import resume from "../assets/files/Bharathi_Kannan_MERN_Stack_Developer_Resume.pdf";

/**
 * Smoothly animates a numeric counter when scrolled into view.
 */
const AnimatedCounter = ({ target, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1100;
    const stepTime = 24;
    const steps = Math.max(1, Math.floor(duration / stepTime));
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const stats = [
  { label: "Years Experience", value: 3, suffix: "+" },
  { label: "Technologies", value: 28, suffix: "+" },
  { label: "End-to-End Delivery", value: 100, suffix: "%" },
];

const highlights = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "Creating responsive websites and web applications with modern frameworks.",
  },
  {
    icon: User,
    title: "UI/UX Design",
    description:
      "Designing intuitive user interfaces and seamless user experiences.",
  },
  {
    icon: Briefcase,
    title: "Project Management",
    description:
      "Leading projects from conception to completion with agile methodologies.",
  },
];

/**
 * Apple Liquid Glass About section with bio, animated stats, highlights, education, and certification.
 */
const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="section-badge">Introduction</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            About <span className="liquid-text-gradient">Me</span>
          </h2>
        </motion.div>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Bio + Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 text-left space-y-5">
              <h3 className="text-2xl font-bold text-foreground">
                Passionate Web &amp; Mobile App Developer
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                I&apos;m a Full Stack Developer specializing in the MERN stack,
                with{" "}
                <strong className="text-foreground font-semibold">
                  3+ years of hands-on experience
                </strong>{" "}
                building modern, scalable, and user-focused web applications. I
                work extensively with React, Redux, JavaScript (ES6+), Node.js,
                Express.js, and MongoDB to develop complete end-to-end
                solutions. On the frontend, I build responsive and intuitive
                interfaces with a strong focus on performance and user
                experience. On the backend, I design and develop secure,
                well-structured RESTful APIs, implementing authentication, data
                validation, business logic, and efficient API integration.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                I&apos;m comfortable working across the entire development
                lifecycle, from designing database schemas and developing APIs
                to testing, debugging, and deployment. I follow clean coding
                practices, modular architecture, proper error handling, and
                version control using Git and GitHub. I also have experience
                with modern development and deployment tools such as Docker and
                CI/CD workflows. I enjoy solving real-world problems, learning
                new technologies, and continuously improving the quality,
                performance, and reliability of the applications I build.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a href="#contact" className="liquid-btn-primary">
                  <Send className="h-4 w-4" />
                  <span>Get In Touch</span>
                </a>
                <a
                  href={resume}
                  download="Bharathi_Kannan_MERN_Stack_Developer_Resume.pdf"
                  className="liquid-btn-glass"
                >
                  <Download className="h-4 w-4 text-primary" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Animated Stats Row */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="liquid-glass-card rounded-2xl p-4 sm:p-5 text-center"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold liquid-text-gradient">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Highlights + Education + Certification */}
          <div className="lg:col-span-5 space-y-5">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="liquid-glass-card rounded-2xl p-5 text-left"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary border border-primary/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-base text-foreground">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="liquid-glass-card rounded-2xl p-5 text-left"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-500 border border-cyan-500/20">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold text-base text-foreground">
                      Education
                    </h4>
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full liquid-glass-pill text-primary">
                      2018 – 2022
                    </span>
                  </div>
                  <p className="text-sm font-medium text-foreground/90 mt-1">
                    B.E./B.Tech, Computer Science &amp; Engineering
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Gnanamani College of Technology, Namakkal • CGPA: 7.61
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Certification Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.32 }}
              className="liquid-glass-card rounded-2xl p-5 text-left"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-500 border border-violet-500/20">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold text-base text-foreground">
                      Certification
                    </h4>
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full liquid-glass-pill text-primary">
                      2023 – 2024
                    </span>
                  </div>
                  <p className="text-sm font-medium text-foreground/90 mt-1">
                    Full Stack Web Development Program
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Ekeeda Education, Mumbai • MERN Stack Specialization
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
