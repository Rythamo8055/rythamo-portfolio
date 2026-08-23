import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Marquee from "@/components/Marquee";
import SectionDividerSVG from "@/components/svg/SectionDividerSVG";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <SectionDividerSVG />
      <Projects />
      <SectionDividerSVG />
      <Skills />
      <SectionDividerSVG />
      <Contact />
    </>
  );
}
