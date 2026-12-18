import Welcome from "@/components/Welcome";
import ScrollButton from "@/components/ScrollButton";
import Sky from "@/components/Sky";
import FishingCat from "@/components/FishingCat";
import { ArrowDown, ArrowUpRight, Download, ArrowUp } from "lucide-react";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import ProjectShowcase from "@/components/ProjectShowcase";
import Testimonials from "@/components/Testimonials";

const whatsapp = "https://wa.me/6281324969451";

export default function Home() {
  return (
    <main>
      <Welcome />
      <header id="about">
        <Sky />
        <nav>
          <a className="pixel logo" href="#about">
            <svg aria-hidden="true" width="36" viewBox="0 0 18 16" fill="currentColor">
              <path d="M1 1h2v1h2v2h8V2h2V1h2v6h1v6h-2v2H2v-2H0V7h1z"/>
              <path fill="#ffa459" d="M2 3h1v1h2v2h8V4h2V3h1v5h1v4h-2v1H3v-1H1V8h1z"/>
              <path d="M4 8h2v3H4zm8 0h2v3h-2zm-4 3h2v1H8z"/>
            </svg>
            okta.
          </a>
          <div className="links">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#tech-stack">Stack</a>
            <a href="#reviews">Reviews</a>
          </div>
          <a className="btn resume" download href="/CV_Marcelino_Oktaviansyah_AI_Engineer.pdf">
            Resume <Download size={17}/>
          </a>
        </nav>
        <div className="intro">
          <div className="pixel hello">Hey, I’m</div>
          <h1>Marcelino<br/>Oktaviansyah<span>.</span></h1>
          <p>AI Engineer · Full-Stack Developer · SDET</p>
          <div className="actions">
            <a className="btn primary" href="#projects">View projects <ArrowDown size={19}/></a>
            <a className="btn" href={whatsapp}>Let’s talk <ArrowUpRight size={19}/></a>
          </div>
        </div>
        <FishingCat />
        <div aria-hidden="true" className="lights"><i/><i/><i/><i/><i/></div>
      </header>
      <ProjectShowcase />
      <Experience />
      <TechStack />
      <Testimonials />
      <footer>
        <h2>Let’s talk.</h2>
        <a href={whatsapp}>WhatsApp <ArrowUpRight/></a>
        <a href="https://linkedin.com/in/marcelino-oktaviansyah-7b6767390">LinkedIn <ArrowUpRight/></a>
        <a href="#about">Top <ArrowUp/></a>
      </footer>
      <ScrollButton />
    </main>
  );
}
