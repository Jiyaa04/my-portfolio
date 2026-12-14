import { Briefcase } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

type Entry = {
  role: string;
  /** Shown in brackets beside the role. */
  type: string;
  company: string;
  start: string;
  end: string;
  description: string;
  skills: string[];
};

// Newest first, same as the Education timeline.
const experiences: Entry[] = [
  {
    role: "Founder",
    type: "Own Startup",
    company: "Constell Technologies",
    start: "April 2026",
    end: "Present",
    description:
      "Running my own company, building custom tech solutions for clients while developing our own product in parallel.",
    skills: ["Custom Tech Solutions", "Product Development"],
  },
  {
    role: "AI Intern",
    type: "Internship",
    company: "Cynapto Technologies Pvt. Ltd.",
    start: "Sept 2025",
    end: "March 2026",
    description:
      "Worked on cutting-edge AI projects involving generative AI models and computer vision solutions.",
    skills: ["Generative AI", "Computer Vision", "LLMs", "Python"],
  },
  {
    role: "AI/ML Intern",
    type: "Internship",
    company: "Blucursor",
    start: "Dec 2024",
    end: "Jan 2025",
    description:
      "Developed computer vision applications and implemented deep learning models for real-world applications.",
    skills: ["OpenCV", "Python", "Deep Learning", "Image Processing"],
  },
];

const Experience = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="experience"
      className="py-20 relative bg-gradient-to-b from-background via-card/20 to-background"
    >
      <div className="absolute inset-0 neural-grid opacity-20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-secondary font-mono block mb-4">
            &lt;experience /&gt;
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground font-mono text-sm">
            // Real-world implementations
          </p>
        </motion.div>

        <ol className="max-w-3xl mx-auto">
          {experiences.map((exp, index) => {
            const isLast = index === experiences.length - 1;
            const featured = index === 0;
            const current = exp.end === "Present";

            return (
              <motion.li
                key={exp.company}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="grid grid-cols-[1.25rem_1fr] md:grid-cols-[8rem_1.25rem_1fr] gap-x-5"
              >
                {/* Dates: their own column on desktop, inside the card on mobile */}
                <div className="hidden md:block pt-1 text-right font-mono text-sm leading-snug tabular-nums text-muted-foreground">
                  <span className="block">{exp.start}</span>
                  <span className={`block ${current ? "text-primary" : ""}`}>
                    – {exp.end}
                  </span>
                </div>

                {/* Spine: a node, then a line running down to the next entry */}
                <div className="flex flex-col items-center">
                  <span
                    aria-hidden="true"
                    className={
                      current
                        ? "mt-1.5 h-3 w-3 shrink-0 rounded-full bg-primary ring-4 ring-primary/20"
                        : "mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 border-muted-foreground/50 bg-background"
                    }
                  />
                  {!isLast && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleY: reduce ? 1 : 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.6, delay: 0.2 + index * 0.08 }}
                      style={{ originY: 0 }}
                      className="mt-1 w-px flex-1 bg-border"
                    />
                  )}
                </div>

                {/* Entry */}
                <div className={isLast ? "" : "pb-10"}>
                  <div
                    className={`rounded-lg border border-border/60 bg-card/40 transition-colors hover:border-primary/40 ${
                      featured ? "p-6" : "p-5"
                    }`}
                  >
                    <h3
                      className={`font-heading font-semibold leading-snug ${
                        featured ? "text-xl" : "text-lg"
                      }`}
                    >
                      {exp.role}{" "}
                      <span className="font-mono text-xs font-normal text-muted-foreground">
                        ({exp.type})
                      </span>
                    </h3>

                    <p className="mt-1.5 flex items-center gap-2 font-medium text-primary">
                      <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {exp.company}
                    </p>

                    <p className="mt-1 font-mono text-xs text-muted-foreground md:hidden">
                      {exp.start} – {exp.end}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                      {exp.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded border border-border/60 bg-muted/40 px-2 py-0.5 font-mono text-xs text-foreground/80"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;