import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import profileImage from "@/assets/profile-jiya.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-background">
      <header className="container mx-auto flex items-center justify-between gap-6 px-6 py-6">
        <a href="#home" aria-label="Jiya Darvai, home" className="flex items-center">
          <img
            src="/images/constell-technologies.png"
            alt="Constell Technologies logo"
            className="h-10 w-auto object-contain"
          />
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
          <a className="transition-colors hover:text-foreground" href="#about">About</a>
          <a className="transition-colors hover:text-foreground" href="#experience">Work</a>
          <a className="transition-colors hover:text-foreground" href="#research">Research</a>
          <a className="transition-colors hover:text-foreground" href="#contact">Contact</a>
        </nav>
        <a href="mailto:darwaijiya@gmail.com" className="hidden items-center gap-1 text-sm font-medium text-primary sm:flex">
          Say hello <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </header>

      <div id="home" className="container mx-auto grid min-h-[calc(100vh-88px)] items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="max-w-3xl">
          <p className="mb-6 flex items-center gap-3 text-sm font-medium text-muted-foreground">
            <span className="h-px w-10 bg-secondary" /> Indore, India · AI &amp; Data Science graduate
          </p>
          <h1 className="text-balance font-heading text-5xl font-semibold leading-[1.08] tracking-tight text-foreground md:text-7xl">
            I’m Jiya — building useful things with <span className="text-primary">technology.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Founder at Constell Technologies. I work across custom software, AI automation, and web and app development — with research that keeps me curious about what comes next.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={() => scrollToSection("contact")} className="rounded-full px-7">
              Let’s talk <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
            <a href="https://drive.google.com/file/d/1xvw1mhNSfEoIBOY0lq6MAgrgS-f_cuQU/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary">
              View my resume
            </a>
          </div>
          <button type="button" onClick={() => scrollToSection("about")} className="mt-16 inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground">
            A little more about me <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:justify-self-end">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-card p-3 shadow-xl">
            <img src={profileImage} alt="Jiya Darvai" className="aspect-[4/5] w-full rounded-[1.5rem] object-cover" />
          </div>
          <div className="absolute -bottom-5 -left-6 max-w-[16rem] rounded-2xl border border-border bg-card p-4 shadow-lg sm:-left-10">
            <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Currently building</p>
            <p className="mt-1 font-heading text-lg font-semibold text-foreground">Constell Technologies</p>
            <p className="mt-1 text-sm text-muted-foreground">Software, AI automation &amp; digital products</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
