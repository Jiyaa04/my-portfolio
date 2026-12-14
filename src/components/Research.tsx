import { motion } from "framer-motion";
import {
  FrostedFolderLookbook,
  type FolderSheet,
} from "@/components/ui/frosted-folder-lookbook";

type Paper = {
  title: string;
  /** Large name on the paper's cover page. */
  venue: string;
  /** Where it lives, shown under the title once published. */
  outlet?: string;
  published: boolean;
  keywords: string[];
  /** Published: the paper itself. Under review: the certificate. */
  href: string;
};

// Published first, then the ones still under review.
const papers: Paper[] = [
  {
    title: "AI-driven EDA for Accelerating Data Understanding",
    venue: "IEEE",
    outlet: "IEEE Xplore",
    published: true,
    keywords: ["Automated EDA", "AI", "Data Science"],
    href: "https://ieeexplore.ieee.org/document/11199227",
  },
  {
    title: "Clustering Students Based on Learning Styles",
    venue: "IEEE",
    outlet: "IEEE Xplore",
    published: true,
    keywords: ["Classification", "AI", "Data Science", "KNN"],
    href: "https://ieeexplore.ieee.org/document/11198965",
  },
  {
    title:
      "Development of Quantum-Ready Digital Wallet using Blockchain by Integrating Post-Quantum Cryptography, Dynamic Fees, and Proof-of-Work Consensus",
    venue: "IEEE",
    outlet: "IEEE Xplore",
    published: true,
    keywords: [
      "Blockchain",
      "Post-Quantum Cryptography",
      "Dynamic Fees",
      "Proof-of-Work",
    ],
    href: "https://ieeexplore.ieee.org/document/11497715",
  },
  {
    title: "AI-powered BMS for EVs",
    venue: "ACET-25",
    published: false,
    keywords: ["AI", "Battery Management", "Predictive Analytics", "IoT"],
    href: "https://drive.google.com/file/d/1XuPDDUFH9ncrJ2G-MckbjLqG66UZzFMA/view?usp=drivesdk",
  },
  {
    title: "Virtual Whiteboard Using Computer Vision",
    venue: "CTDP",
    published: false,
    keywords: ["Computer Vision", "Gesture Recognition", "HCI"],
    href: "https://drive.google.com/file/d/1CvkXZBBpl6FravMqmXC7TbfpNf8pwpap/view?usp=drivesdk",
  },
  {
    title: "Optimizing Document Processing",
    venue: "ICACTMMS",
    published: false,
    keywords: ["OCR", "Deep Learning", "NLP"],
    href: "https://drive.google.com/file/d/156gRoYaIYaOUln5JJYY4vT_iEcrZllYS/view?usp=drivesdk",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** The face of each print: a ruled notebook page with the venue large on it.
    Everything is sized in em off the folder's own caption size, so it scales
    with the print. */
function PaperCover({
  index,
  total,
  paper,
}: {
  index: number;
  total: number;
  paper: Paper;
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "0.9em 0.8em 0.8em 1.7em",
        fontSize: "var(--ffl-c)",
        color: "#dff3f6",
        background: "linear-gradient(165deg,#0f3b47 0%,#08303b 46%,#061d27 100%)",
      }}
    >
      {/* Ruled lines and a margin rule, like a notebook page */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "repeating-linear-gradient(180deg, transparent 0, transparent 1.55em, rgba(223,243,246,0.07) 1.55em, rgba(223,243,246,0.07) calc(1.55em + 1px))",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "1.15em",
          width: 1,
          background: "rgba(98,200,212,0.45)",
        }}
      />

      <div
        style={{
          position: "relative",
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.78em",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(223,243,246,0.6)",
        }}
      >
        <span>Paper</span>
        <span>
          {pad(index)} / {pad(total)}
        </span>
      </div>

      <div
        style={{
          position: "relative",
          fontSize: "2.1em",
          fontWeight: 700,
          letterSpacing: "-0.01em",
          lineHeight: 1,
          whiteSpace: "nowrap",
          color: paper.published ? "#62c8d4" : "#f1fbfc",
        }}
      >
        {paper.venue}
      </div>

      <p
        style={{
          position: "relative",
          margin: 0,
          fontSize: "0.78em",
          lineHeight: 1.5,
          color: "rgba(223,243,246,0.72)",
        }}
      >
        {paper.keywords.join(" / ")}
      </p>
    </div>
  );
}

const sheets: FolderSheet[] = papers.map((paper, i) => ({
  title: paper.title,
  alt: paper.title,
  detail: paper.published
    ? `Published · ${paper.outlet}`
    : `Under Review · ${paper.venue}`,
  href: paper.href,
  linkLabel: paper.published ? "Read paper" : "View certificate",
  visual: <PaperCover index={i + 1} total={papers.length} paper={paper} />,
}));

const Research = () => {
  return (
    <section
      id="research"
      className="py-20 relative bg-gradient-to-b from-background via-card/30 to-background"
    >
      <div className="absolute inset-0 neural-grid opacity-20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs uppercase tracking-widest text-secondary font-mono block mb-4">
            &lt;research /&gt;
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Research & <span className="text-gradient">Publications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm">
            // Pushing boundaries of AI and ML
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto max-w-6xl"
        >
          <FrostedFolderLookbook
            title="Research"
            subtitle="Papers & publications"
            line="Jiya Darvai"
            footer="6 papers"
            wordmark="Papers"
            sheets={sheets}
            openLabel="Open folder"
            closeLabel="Close"
            background="transparent"
            height="min(56rem, max(38rem, 92svh))"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Research;