import { useState } from "react";
import { Cloud, Code2, Database, Server, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const skills = [
  // Frontend
  { name: "HTML5 / CSS3", level: 95, category: "frontend" },
  { name: "JavaScript (ES6+)", level: 85, category: "frontend" },
  { name: "TypeScript", level: 65, category: "frontend" },
  { name: "React.js", level: 90, category: "frontend" },
  { name: "Next.js", level: 70, category: "frontend" },
  { name: "Redux Toolkit", level: 85, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "Bootstrap", level: 90, category: "frontend" },

  // Backend
  { name: "Node.js", level: 85, category: "backend" },
  { name: "Express.js", level: 85, category: "backend" },
  { name: "REST APIs", level: 85, category: "backend" },
  { name: "Socket.IO", level: 80, category: "backend" },
  { name: "JWT Authentication", level: 80, category: "backend" },
  { name: "OAuth Authentication", level: 70, category: "backend" },

  // Database
  { name: "MongoDB", level: 90, category: "database" },
  { name: "Mongoose", level: 85, category: "database" },
  { name: "MySQL", level: 80, category: "database" },
  { name: "PostgreSQL", level: 75, category: "database" },

  // DevOps & Cloud
  { name: "Docker", level: 70, category: "devops" },
  { name: "AWS", level: 65, category: "devops" },
  { name: "CI/CD", level: 65, category: "devops" },
  { name: "GitHub Actions", level: 65, category: "devops" },

  // Tools
  { name: "Git / GitHub", level: 90, category: "tools" },
  { name: "VS Code", level: 95, category: "tools" },
  { name: "Postman", level: 90, category: "tools" },
  { name: "MongoDB Compass", level: 85, category: "tools" },
  { name: "MySQL Workbench", level: 80, category: "tools" },
  { name: "pgAdmin", level: 75, category: "tools" },
];

const categories = [
  "all",
  "frontend",
  "backend",
  "database",
  "devops",
  "tools",
];

const categoryIcons = {
  frontend: Code2,
  backend: Server,
  database: Database,
  devops: Cloud,
  tools: Wrench,
};

/**
 * Apple Liquid Glass Skills section with interactive category filtering and animated progress bars.
 */
const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative z-10">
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
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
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
                  "relative px-5 py-2 rounded-full text-sm font-medium capitalize transition-colors cursor-pointer",
                  isActive
                    ? "text-white"
                    : "liquid-glass-pill text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillsFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 shadow-md shadow-indigo-500/25 -z-10"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill, idx) => {
            const Icon = categoryIcons[skill.category] || Code2;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.03, 0.25),
                }}
                whileHover={{ y: -4 }}
                className="liquid-glass-card rounded-2xl p-5 text-left"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/12 text-primary border border-primary/20">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-semibold text-base text-foreground">
                      {skill.name}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full liquid-glass-pill text-primary">
                    {skill.level}%
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-foreground/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
