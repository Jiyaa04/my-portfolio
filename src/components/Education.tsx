import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";

type Entry = {
  icon: typeof GraduationCap;
  level: string;
  degree: string;
  institution: string;
  years: string;
  scoreLabel: string;
  score: string;
};

// Newest first, so the line reads top-to-bottom as "where I am -> where I started".
const education: Entry[] = [
  {
    icon: GraduationCap,
    level: "Graduation",
    degree: "B.Tech in Artificial Intelligence & Data Science",
    institution: "PIEMR, Indore",
    years: "2022 – 2026",
    scoreLabel: "CGPA",
    score: "7.7",
  },
  {
    icon: School,
    level: "Higher Secondary",
    degree: "Class 12th",
    institution: "St. Arnold's Hr. Sec. School",
    years: "2022",
    scoreLabel: "Percentage",
    score: "69%",
  },
  {
    icon: School,
    level: "Secondary",
    degree: "Class 10th",
    institution: "St. Arnold's Hr. Sec. School",
    years: "2020",
    scoreLabel: "Percentage",
    score: "87%",
  },
];

const Education = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="education"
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
          <span className="text-xs uppercase tracking-widest text-accent font-mono block mb-4">
            &lt;education /&gt;
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Academic <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-muted-foreground font-mono text-sm">
            // Building foundations in AI & Data Science
          </p>
        </motion.div>

        <ol className="max-w-3xl mx-auto">
          {education.map((edu, index) => {
            const Icon = edu.icon;
            const isLast = index === education.length - 1;
            const featured = index === 0;

            return (
              <motion.li
                key={edu.degree}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="grid grid-cols-[1.25rem_1fr] md:grid-cols-[7rem_1.25rem_1fr] gap-x-5"
              >
                {/* Years: their own column on desktop, inside the card on mobile */}
                <div className="hidden md:block pt-1 text-right font-mono text-sm text-muted-foreground tabular-nums">
                  {edu.years}
                </div>

                {/* Spine: a node, then a line running down to the next entry */}
                <div className="flex flex-col items-center">
                  <span
                    aria-hidden="true"
                    className={
                      featured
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
                    <div className="flex items-start justify-between gap-6">
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          {edu.level}
                          <span className="md:hidden normal-case tracking-normal">
                            · {edu.years}
                          </span>
                        </p>
                        <h3
                          className={`mt-2 font-heading font-semibold leading-snug ${
                            featured ? "text-xl" : "text-lg"
                          }`}
                        >
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm text-foreground/70">
                          {edu.institution}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p
                          className={`font-heading font-bold tabular-nums leading-none text-primary ${
                            featured ? "text-3xl" : "text-2xl"
                          }`}
                        >
                          {edu.score}
                        </p>
                        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          {edu.scoreLabel}
                        </p>
                      </div>
                    </div>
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

export default Education;