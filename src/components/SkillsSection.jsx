import { useState } from "react";
import { motion } from "framer-motion";
import {
  SiBootstrap,
  SiCss,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenid,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { TbApi, TbCompass, TbDatabaseCog, TbInfinity } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";

const skills = [
  // Frontend
  {
    name: "HTML5 / CSS3",
    category: "frontend",
    icons: [
      { Icon: SiHtml5, colorClass: "text-[#E34F26]" },
      { Icon: SiCss, colorClass: "text-[#264DE4] dark:text-[#38BDF8]" },
    ],
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    icon: SiJavascript,
    colorClass: "text-[#CA8A04] dark:text-[#F7DF1E]",
  },
  {
    name: "TypeScript",
    category: "frontend",
    icon: SiTypescript,
    colorClass: "text-[#2563EB] dark:text-[#60A5FA]",
  },
  {
    name: "React.js",
    category: "frontend",
    icon: SiReact,
    colorClass: "text-[#0891B2] dark:text-[#61DAFB]",
  },
  {
    name: "Next.js",
    category: "frontend",
    icon: SiNextdotjs,
    colorClass: "text-heading",
  },
  {
    name: "Redux Toolkit",
    category: "frontend",
    icon: SiRedux,
    colorClass: "text-[#764ABC] dark:text-[#A78BFA]",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    icon: SiTailwindcss,
    colorClass: "text-[#06B6D4] dark:text-[#22D3EE]",
  },
  {
    name: "Bootstrap",
    category: "frontend",
    icon: SiBootstrap,
    colorClass: "text-[#7952B3] dark:text-[#A78BFA]",
  },

  // Backend
  {
    name: "Node.js",
    category: "backend",
    icon: SiNodedotjs,
    colorClass: "text-[#16A34A] dark:text-[#4ADE80]",
  },
  {
    name: "Express.js",
    category: "backend",
    icon: SiExpress,
    colorClass: "text-heading",
  },
  {
    name: "REST APIs",
    category: "backend",
    icon: TbApi,
    colorClass: "text-accent-secondary",
  },
  {
    name: "Socket.IO",
    category: "backend",
    icon: SiSocketdotio,
    colorClass: "text-heading",
  },
  {
    name: "JWT Authentication",
    category: "backend",
    icon: SiJsonwebtokens,
    colorClass: "text-primary",
  },
  {
    name: "OAuth Authentication",
    category: "backend",
    icon: SiOpenid,
    colorClass: "text-accent-secondary",
  },

  // Database
  {
    name: "MongoDB",
    category: "database",
    icon: SiMongodb,
    colorClass: "text-[#15803D] dark:text-[#4ADE80]",
  },
  {
    name: "Mongoose",
    category: "database",
    icon: SiMongoose,
    colorClass: "text-[#880000] dark:text-[#F87171]",
  },
  {
    name: "MySQL",
    category: "database",
    icon: SiMysql,
    colorClass: "text-[#0284C7] dark:text-[#38BDF8]",
  },
  {
    name: "PostgreSQL",
    category: "database",
    icon: SiPostgresql,
    colorClass: "text-[#336791] dark:text-[#60A5FA]",
  },

  // DevOps & Cloud
  {
    name: "Docker",
    category: "devops",
    icon: SiDocker,
    colorClass: "text-[#0284C7] dark:text-[#38BDF8]",
  },
  {
    name: "AWS",
    category: "devops",
    icon: FaAws,
    colorClass: "text-[#D97706] dark:text-[#FB923C]",
  },
  {
    name: "CI/CD",
    category: "devops",
    icon: TbInfinity,
    colorClass: "text-accent-secondary",
  },
  {
    name: "GitHub Actions",
    category: "devops",
    icon: SiGithubactions,
    colorClass: "text-[#2563EB] dark:text-[#60A5FA]",
  },

  // Tools
  {
    name: "Git / GitHub",
    category: "tools",
    icons: [
      { Icon: SiGit, colorClass: "text-[#EA580C] dark:text-[#F97316]" },
      { Icon: SiGithub, colorClass: "text-heading" },
    ],
  },
  {
    name: "VS Code",
    category: "tools",
    icon: VscVscode,
    colorClass: "text-[#0284C7] dark:text-[#38BDF8]",
  },
  {
    name: "Postman",
    category: "tools",
    icon: SiPostman,
    colorClass: "text-[#EA580C] dark:text-[#FF6C37]",
  },
  {
    name: "MongoDB Compass",
    category: "tools",
    icon: TbCompass,
    colorClass: "text-[#15803D] dark:text-[#4ADE80]",
  },
  {
    name: "MySQL Workbench",
    category: "tools",
    icon: TbDatabaseCog,
    colorClass: "text-[#0284C7] dark:text-[#38BDF8]",
  },
  {
    name: "pgAdmin",
    category: "tools",
    icon: SiPostgresql,
    colorClass: "text-[#336791] dark:text-[#60A5FA]",
    BadgeIcon: Settings2,
  },
];

const categories = [
  "all",
  "frontend",
  "backend",
  "database",
  "devops",
  "tools",
];

/**
 * Midnight Pro Liquid Glass Skills section displaying official technology icons
 * with interactive category filtering and responsive grid layout.
 */
const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative z-10 overflow-x-clip">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="section-badge">Technical Stack</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-heading">
            My <span className="liquid-text-gradient">Skills</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto text-sm sm:text-base">
            Technologies and tools I use to architect, build, and deploy modern
            full-stack applications.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "relative isolate px-5 py-2 rounded-full text-sm font-medium capitalize transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isActive
                    ? "text-primary-foreground"
                    : "liquid-glass-pill text-body hover:text-heading hover:border-primary/35"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillsFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full liquid-accent-surface z-0 pointer-events-none"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Technology Icon Grid: 2 cols mobile, 3 cols tablet, 4 cols desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5 items-stretch">
          {filteredSkills.map((skill, idx) => {
            const SingleIcon = skill.icon;
            const BadgeIcon = skill.BadgeIcon;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.025, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden liquid-glass-card rounded-2xl px-3 py-5 sm:px-5 sm:py-6 flex flex-col items-center justify-center text-center gap-3.5 h-full w-full min-w-0"
              >
                {/* Subtle accent top glow on hover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ background: "var(--skill-card-glow)" }}
                />

                {/* Icon Container */}
                <div
                  className={cn(
                    "relative z-10 flex h-14 sm:h-16 items-center justify-center rounded-2xl liquid-skill-icon-well transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105",
                    skill.icons ? "px-3.5 gap-2" : "w-14 sm:w-16"
                  )}
                >
                  {skill.icons ? (
                    skill.icons.map((item, iconIdx) => {
                      const TechIcon = item.Icon;
                      return (
                        <TechIcon
                          key={iconIdx}
                          aria-hidden="true"
                          className={cn("h-6 w-6 sm:h-7 sm:w-7 shrink-0", item.colorClass)}
                        />
                      );
                    })
                  ) : (
                    <>
                      <SingleIcon
                        aria-hidden="true"
                        className={cn("h-7 w-7 sm:h-8 sm:w-8 shrink-0", skill.colorClass)}
                      />
                      {BadgeIcon && (
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-secondary border border-border text-accent-secondary"
                        >
                          <BadgeIcon className="h-3 w-3" />
                        </span>
                      )}
                    </>
                  )}
                </div>

                {/* Skill Name */}
                <h3 className="relative z-10 text-xs sm:text-sm font-semibold text-heading leading-snug tracking-tight break-words max-w-full">
                  {skill.name}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
