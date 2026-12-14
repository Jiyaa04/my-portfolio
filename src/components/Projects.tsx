import { motion } from "framer-motion";
import ProjectStackScroll, { type ProjectCard } from "@/components/ui/project-stack-scroll";

const projects: ProjectCard[] = [
  {
    title: "AQI Prediction Model",
    subtitle: "Time Series Forecasting using LSTM",
    description:
      "Built an FB - Prophet deep learning model to predict Air Quality Index with high accuracy, helping environmental monitoring.",
    tech: ["Python", "FB-Prophet", "TensorFlow", "Data Analysis"],
    github: "https://github.com/Jiyaa04/AeroSense",
    theme: { bg: "#d9e8d2", fg: "#10261a", accent: "#1f7a4d", on: "#ffffff" },
  },
  {
    title: "Air Canvas",
    subtitle: "Draw using Hand Gestures",
    description:
      "Developed a computer vision application using OpenCV that allows users to draw in the air using hand gestures and real-time tracking.",
    tech: ["Python", "OpenCV", "Computer Vision", "MediaPipe"],
    github: "https://github.com/Jiyaa04/Virtual-Board",
    theme: { bg: "#101a3a", fg: "#f2f0ff", accent: "#ff7a59", on: "#1a0d08" },
  },
  {
    title: "Document Summarizer",
    subtitle: "NLP + Transformers",
    description:
      "Created an NLP-powered tool that automatically summarizes long documents using advanced natural language processing techniques.",
    tech: ["Python", "NLP", "Transformers", "BERT"],
    github: "https://github.com/Jiyaa04/Document-Summerize",
    theme: { bg: "#f3e6c8", fg: "#2a1d0d", accent: "#b4441c", on: "#ffffff" },
  },
  {
    title: "Document Scanner",
    subtitle: "OCR, Edge Detection, Tesseract",
    description:
      "Implemented an OCR-based document scanner that digitizes physical documents with high accuracy and text extraction capabilities.",
    tech: ["Python", "OCR", "Tesseract", "Image Processing"],
    github: "https://github.com/Jiyaa04/Edge_Detection",
    theme: { bg: "#e9e9ee", fg: "#15151c", accent: "#3b4cff", on: "#ffffff" },
  },
  {
    title: "Crowd Analysis System",
    subtitle: "People Counting via Computer Vision",
    description:
      "Developed a computer vision system for real-time crowd detection, tracking, and analysis for public safety applications.",
    tech: ["Python", "YOLO", "Computer Vision", "Deep Learning"],
    github: "https://github.com/Jiyaa04/IBM-TechXchange-CrowdDetection",
    theme: { bg: "#1b1b1b", fg: "#f4f4f0", accent: "#f2c230", on: "#1b1b1b" },
  },
  {
    title: "Document Vector RAG",
    subtitle: "Retrieval-Augmented Generation in Langflow",
    description:
      "Upload PDFs like train tickets, invoices or technical specs and query them in natural language for precise, context-aware answers. Runs on Langflow's built-in Chroma store with Gemini Flash Lite for fast inference, in a fully visual node pipeline.",
    tech: ["Langflow", "Gemini API", "ChromaDB", "Python"],
    // NOTE: confirm the repo name/URL
    github: "https://github.com/Jiyaa04/Document-Vector-RAG",
    theme: { bg: "#cfe3ee", fg: "#0e2a3a", accent: "#0b6fa4", on: "#ffffff" },
  },
  {
    title: "HR Automation Pipeline",
    subtitle: "Gmail to Airtable workflow in Langflow",
    description:
      "Reads filtered Gmail emails (including PDF attachments), uses Gemini to pull out client name, email and record IDs, then creates or updates Airtable records. If-Else routing handles HR decisions and support approvals automatically.",
    tech: ["Langflow", "Gemini", "Airtable API", "Gmail"],
    // NOTE: confirm the repo name/URL
    github: "https://github.com/Jiyaa04/hr-agentic-workflow",
    theme: { bg: "#f0d9e4", fg: "#3a1026", accent: "#a31d5e", on: "#ffffff" },
  },
];

const Projects = () => {
  return (
    <section id="projects" className="pt-20 relative bg-gradient-to-b from-background via-card/30 to-background">
      <div className="absolute inset-0 neural-grid opacity-20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="text-xs uppercase tracking-widest text-primary font-mono block mb-4">
            &lt;projects /&gt;
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Featured <span className="text-gradient">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm">
            // Showcasing innovative AI and ML solutions
          </p>
        </motion.div>
      </div>

      <div className="relative z-10 w-full">
        <ProjectStackScroll projects={projects} height="min(100svh, 880px)" fontHref={null} />
      </div>
    </section>
  );
};

export default Projects;