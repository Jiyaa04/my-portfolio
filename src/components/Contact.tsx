import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const FORM_ENDPOINT = "https://formspree.io/f/mkgpbzwv";

// One look for every field, so nothing is the odd one out in a dark theme.
const fieldClass =
  "bg-background/60 border-border/60 placeholder:text-muted-foreground/70 focus-visible:border-primary/60";

const Contact = () => {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Request failed");

      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 relative bg-gradient-to-br from-background via-card/30 to-background"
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
          <span className="text-xs uppercase tracking-widest text-primary font-mono block mb-4">
            &lt;contact /&gt;
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm">
            // Have a project or want to chat about AI? Reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_1.5fr] md:gap-14"
        >
          {/* Direct contact */}
          <div className="md:pt-2">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Email
            </p>
            <a
              href="mailto:darwaijiya@gmail.com"
              className="mt-2 inline-flex items-center gap-2.5 break-all text-lg text-foreground transition-colors hover:text-primary"
            >
              <Mail className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              darwaijiya@gmail.com
            </a>

            <blockquote className="mt-10 border-l border-border pl-5 italic text-foreground/75">
              Curiosity drives creation — and that's where every AI journey
              begins.
            </blockquote>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-lg border border-border/60 bg-card/40 p-6 md:p-8"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Name
              </label>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Your name"
                required
                className={fieldClass}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="your.email@example.com"
                required
                className={fieldClass}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder={`def collaborate(idea): return "Let's build something cool!"`}
                rows={5}
                required
                className={`${fieldClass} resize-none`}
              />
            </div>

            <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
              <Send className="mr-2 h-4 w-4" aria-hidden="true" />
              {sending ? "Sending..." : "Send message"}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;