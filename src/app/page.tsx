import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <div className="section-divider mx-6" />
      <Projects />
      <div className="section-divider mx-6" />
      <Skills />
      <div className="section-divider mx-6" />
      <Contact />
    </>
  );
}
