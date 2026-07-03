import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Tableau from "@/components/Tableau";
import CaseStudies from "@/components/CaseStudies";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Tableau />
        <CaseStudies />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
