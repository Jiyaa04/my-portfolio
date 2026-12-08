import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, Star, Mic, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const awardImages = [
  {
    src: "/images/best-outgoing-ambassador-stage.png",
    alt: "Jiya Darvai receiving the Best Outgoing Student Ambassador award on stage at PIEMR’s Urojtsav 2K26",
    caption: "Receiving the award at Urojtsav 2K26",
  },
  {
    src: "/images/best-outgoing-ambassador-certificate.png",
    alt: "Best Outgoing Student Ambassador plaque and Certificate of Appreciation from PIEMR",
    caption: "The recognition and certificate",
  },
];

const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: "IBM TechXchange 2025",
      description: "Top 50 — WatsonX Hackathon",
      category: "Hackathon",
      link: "https://www.credly.com/badges/71f0e513-ed44-45ad-97be-517e6e599e7c/linked_in_profile",
    },
    {
      icon: Star,
      title: "NVIDIA CUDA Programming",
      description: "Python Programming Certification",
      category: "Certification",
      link: "https://drive.google.com/file/d/1RFJWRE-wkFvVBm5DBTF9ZKr9gFJJ3KiY/view",
    },
    {
      icon: Award,
      title: "Best Delegate",
      description: "PMUN",
      category: "Leadership",
      link: "https://drive.google.com/file/d/18zWMcYqf8rybwH9UkATDo79C66_gZYtc/view",
    },
    {
      icon: Trophy,
      title: "IIITM Gwalior Hackathon",
      description: "Top Performer among hundreds",
      category: "Hackathon",
      link: "https://drive.google.com/file/d/1C260T8bVFoSdZW6nPu8Ralr9V9OO9rPo/view",
    },
    {
      icon: BookOpen,
      title: "Leadership & Sustainability",
      description: "IUCEE Certification",
      category: "Certification",
      link: "https://drive.google.com/file/d/1raHtCsJZYpLj8M0OpL44PTtFs2fzhK-6/view",
    },
    {
      icon: Mic,
      title: "Head Anchoring Coordinator",
      description: "Anchored 10+ college events at PIEMR",
      category: "Leadership",
      link: "https://drive.google.com/file/d/1Ww8zO_XRTpRA4iEoqlnOx-fEBu9nogBD/view",
    },
  ];

  return (
    <section id="achievements" className="relative py-24">
      <div className="container relative z-10 mx-auto px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Recognition</p>
          <h2 className="font-heading text-4xl font-semibold tracking-tight text-foreground md:text-5xl">A moment I’ll remember.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">Honoured as PIEMR’s Best Outgoing Student Ambassador at Urojtsav 2K26 — awarded to one student across the full B.Tech batch.</p>
        </div>

        <Card className="mb-14 overflow-hidden rounded-3xl border-border bg-card p-4 shadow-sm md:p-6">
          <div className="grid gap-4 md:grid-cols-2">
            {awardImages.map((image) => (
              <figure key={image.src}>
                <img src={image.src} alt={image.alt} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover object-center" />
                <figcaption className="px-1 pt-3 text-sm text-muted-foreground">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-5">
            <Badge className="rounded-full bg-primary px-3 py-1 text-primary-foreground">Best Outgoing Student Ambassador</Badge>
            <span className="text-sm text-muted-foreground">PIEMR · B.Tech (AI &amp; DS) · Batch 2022–26</span>
          </div>
        </Card>

        <div className="mb-7">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">More milestones</p>
          <h3 className="font-heading text-2xl font-semibold text-foreground">Awards &amp; certifications</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.a
                key={achievement.title}
                href={achievement.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Card className="h-full rounded-2xl border-border bg-card p-5 transition-colors group-hover:border-primary/50">
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-muted p-3 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></div>
                    <div>
                      <Badge variant="secondary" className="mb-2 rounded-full">{achievement.category}</Badge>
                      <h4 className="font-heading text-base font-semibold text-foreground">{achievement.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{achievement.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
