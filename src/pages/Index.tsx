import { useCallback, useState } from "react";
import Loader from "@/components/Loader";
import VSCodeLayout from "@/components/VSCodeLayout";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import GalleryMarquee from "@/components/GalleryMarquee";
import Contact from "@/components/Contact";

const Index = () => {
  const [loading, setLoading] = useState(true);
  const handleComplete = useCallback(() => setLoading(false), []);

  if (loading) return <Loader onComplete={handleComplete} />;

  return (
    <VSCodeLayout>
      <div id="home">
        <Hero />
      </div>
      <About />
      <Education />
      <Experience />
      <Skills />
      <Projects />
      <Research />
      <div id="achievements">
        <GalleryMarquee />
      </div>
      <Contact />
    </VSCodeLayout>
  );
};

export default Index;