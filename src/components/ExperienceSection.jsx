import { Briefcase, Calendar, CheckCircle2, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    id: 1,
    role: "Full Stack Developer",
    company: "Competition Team Technology (India) Pvt Ltd (Foxconn)",
    duration: "Oct 2024 – Present",
    type: "work",
    responsibilities: [
      "Developed scalable full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
      "Built responsive and reusable frontend components using React.js, Bootstrap, and Tailwind CSS.",
      "Designed and developed RESTful APIs using Node.js and Express.js with MongoDB and Mongoose.",
      "Implemented CRUD operations across multiple modules, JWT authentication, and Formik & Yup form validation.",
      "Optimized API response times and database queries, and integrated Cloudinary for media management.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "Bootstrap",
      "JWT",
      "Cloudinary",
      "Git & GitHub",
    ],
  },
  {
    id: 2,
    role: "Full Stack Web Development Program",
    company: "Ekeeda Education, Mumbai",
    duration: "2023 – 2024",
    type: "certification",
    responsibilities: [
      "Completed an intensive MERN Stack development program covering MongoDB, Express.js, React.js, and Node.js.",
      "Gained hands-on experience building real-world applications using industry-standard tools and workflows.",
      "Applied best practices in RESTful API design, authentication, and Redux state management.",
    ],
    technologies: [
      "MERN Stack",
      "REST APIs",
      "Redux Toolkit",
      "Authentication",
      "State Management",
    ],
  },
];

/**
 * Apple Liquid Glass Experience vertical timeline section.
 */
const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 relative z-10">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="section-badge">Career Journey</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-heading">
            Professional{" "}
            <span className="liquid-text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto text-sm sm:text-base">
            My professional timeline building production web applications and
            full-stack systems.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-10">
          {/* Subtle vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-0.5 rounded-full"
            style={{ background: "var(--timeline-gradient)" }}
          />

          {experiences.map((item, idx) => {
            const Icon = item.type === "work" ? Briefcase : GraduationCap;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  className="absolute -left-6 sm:-left-10 top-6 flex h-5 w-5 sm:h-8 sm:w-8 items-center justify-center rounded-full liquid-accent-surface ring-4 ring-background"
                  style={{ boxShadow: "var(--node-shadow)" }}
                >
                  <Icon className="h-3 w-3 sm:h-4 sm:w-4" />
                </span>

                {/* Glass Experience Card */}
                <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                        {item.role}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-primary mt-0.5">
                        {item.company}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 w-fit px-3.5 py-1.5 rounded-full liquid-glass-pill text-xs font-semibold text-heading/90">
                      <Calendar className="h-3.5 w-3.5 text-accent-secondary" />
                      {item.duration}
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-6">
                    {item.responsibilities.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-accent-secondary shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium rounded-full liquid-glass-pill text-heading/90 hover:border-primary/35"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
