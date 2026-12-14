import { motion, useReducedMotion } from "framer-motion";

type Skill = {
  name: string;
  /** Supporting detail shown under the name. */
  note?: string;
};

type Group = {
  title: string;
  skills: Skill[];
};

const groups: Group[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python" },
      { name: "SQL" },
      { name: "HTML & CSS" },
      { name: "CUDA Python" },
    ],
  },
  {
    title: "Agentic AI, LLMs & GenAI",
    skills: [
      {
        name: "LangChain & LangGraph",
        note: "Real-world multi-agent workflows",
      },
      { name: "Retrieval-Augmented Generation (RAG) & Hallucination Evaluation" },
      {
        name: "Prompt Engineering & LLM Integrations",
        note: "Groq LLM, Watsonx",
      },
      { name: "Chainlit" },
    ],
  },
  {
    title: "Machine Learning, Deep Learning & Computer Vision",
    skills: [
      {
        name: "Transformers & Attention Mechanisms",
        note: "Smart Battery Management Systems",
      },
      {
        name: "Computer Vision & Lip-Sync / Video Pipelines",
        note: "OpenCV, MediaPipe, Segment Anything Model (SAM), MTCNN, TS-TalkNet, YOLO",
      },
      {
        name: "Anomaly Detection & Edge AI",
        note: "NVIDIA Jetson AGX Orin",
      },
      { name: "Time-Series Forecasting & Data Science" },
    ],
  },
  {
    title: "Frontend & Full-Stack Web Development",
    skills: [
      { name: "React & Next.js" },
      { name: "Tailwind CSS & Framer Motion" },
      { name: "Vite & shadcn/ui" },
      { name: "Interactive 3D Web Models" },
    ],
  },
  {
    title: "Backend & APIs",
    skills: [{ name: "FastAPI & Flask" }, { name: "REST APIs & Webhooks" }],
  },
  {
    title: "Databases & Vector Stores",
    skills: [
      { name: "PostgreSQL & TimescaleDB" },
      { name: "Supabase" },
      { name: "Vector Databases", note: "Qdrant & FAISS" },
      { name: "Lightweight / Analytical DBs", note: "SQLite & DuckDB" },
      { name: "MySQL / MariaDB" },
    ],
  },
  {
    title: "Cloud, Deployment & Developer Tools",
    skills: [
      { name: "Docker & Kubernetes", note: "Containerization and orchestration" },
      { name: "Git & GitHub" },
      { name: "Vercel, Netlify & Hostinger" },
      { name: "DNS & Domain Management" },
    ],
  },
];

const Skills = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-20 relative bg-gradient-to-b from-background via-card/30 to-background"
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
            &lt;skills /&gt;
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm">
            # Tools and technologies I work with
          </p>
        </motion.div>

        {/* Columns, not a grid, so panels of different lengths pack without gaps */}
        <div className="max-w-5xl mx-auto columns-1 md:columns-2 gap-6">
          {groups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
              className="mb-6 break-inside-avoid rounded-lg border border-border/60 bg-card/40 p-6 transition-colors hover:border-primary/40"
            >
              <div className="mb-4 flex items-baseline gap-3 border-b border-border/60 pb-3">
                <span className="font-mono text-xs tabular-nums text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-lg font-semibold leading-snug">
                  {group.title}
                </h3>
              </div>

              <ul>
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="border-b border-border/40 py-2.5 last:border-b-0 last:pb-0 first:pt-0"
                  >
                    <span className="text-sm text-foreground/90">
                      {skill.name}
                    </span>
                    {skill.note && (
                      <span className="mt-0.5 block font-mono text-xs leading-relaxed text-muted-foreground">
                        {skill.note}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;