import { Mail, Linkedin, Github, Code2, MessageCircle } from "lucide-react";
import profileImage from "@/assets/profile-jiya.jpg";
import { motion, useReducedMotion } from "framer-motion";

const About = () => {
  const reduce = useReducedMotion();

  const socialLinks = [
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/jiya-darvai-baa061265/",
      label: "LinkedIn",
    },
    {
      icon: Github,
      href: "https://github.com/Jiyaa04",
      label: "GitHub",
    },
    {
      icon: MessageCircle,
      href: "https://wa.me/919753450189",
      label: "WhatsApp",
    },
  ];

  // One look for every contact link, so they read as a set.
  const linkClass =
    "inline-flex items-center gap-2.5 rounded-lg border border-border/60 bg-card/40 px-4 py-2.5 font-mono text-sm text-foreground/90 transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50";

  return (
    <section
      id="about"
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
          <div className="inline-flex items-center gap-2 mb-4">
            <Code2 className="w-4 h-4 text-primary" />
            <span className="text-xs uppercase tracking-widest text-primary font-mono">
              &lt;about&gt;
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            My <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-muted-foreground font-mono text-sm">
            // Building the future with AI, one line at a time
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center max-w-5xl mx-auto">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "-60px" }}
            className="relative mx-auto w-full max-w-sm md:max-w-none"
          >
            {/* A single, still offset outline behind the photo */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg border border-primary/40"
            />
            <img
              src={profileImage}
              alt="Jiya Darvai - AI & ML Developer"
              className="relative w-full rounded-lg border border-border/60 object-cover shadow-lg"
            />
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-8"
          >
            {/* The docstring: quotes in mono, body indented like code */}
            <div className="rounded-lg border border-border/60 bg-card/40 p-6">
              <p className="font-mono text-sm text-muted-foreground">"""</p>
              <div className="my-3 space-y-4 border-l border-border pl-5">
                <p className="text-base leading-relaxed text-foreground/90">
                  Hey it's Jiya. I am{" "}
                  <span className="text-primary font-semibold">
                    a B tech in Artificial Intelligence and Data Science
                    graduate .
                  </span>{" "}
                  I am passionate about leveraging AI to solve real world
                  challenges.
                </p>
                <p className="text-base leading-relaxed text-foreground/90">
                  Beyond coding, I am a well communicator, leader a curious
                  learner who believes in technology finds its true purpose when
                  used to empower the marginalized.
                </p>
              </div>
              <p className="font-mono text-sm text-muted-foreground">"""</p>
            </div>

            {/* Contact */}
            <div className="flex flex-wrap gap-3">
              <a href="mailto:darwaijiya@gmail.com" className={linkClass}>
                <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                darwaijiya@gmail.com
              </a>
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <Icon className="w-4 h-4 text-primary" aria-hidden="true" />
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;