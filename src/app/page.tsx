import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Marquee from "@/components/Marquee";
import SectionRail from "@/components/SectionRail";
import SectionDividerSVG from "@/components/svg/SectionDividerSVG";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <div id="about">
        <About />
      </div>
      <SectionDividerSVG />
      <div id="work">
        <Projects />
      </div>
      <SectionDividerSVG />
      <div id="skills">
        <Skills />
      </div>
      <SectionDividerSVG />
      <div id="contact">
        <Contact />
      </div>
      <SectionRail />
    </>
  );
}
