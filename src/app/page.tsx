import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { siteGraph } from "@/lib/seo";

// Daily rebuild keeps the age, experience label and blog feed fresh.
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <JsonLd data={siteGraph()} />
      <main id="main" className="mx-auto max-w-5xl px-4 sm:px-6">
        <Hero />
        <Projects />
        <Experience />
      </main>
      <About />
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <TechStack />
        <Writing />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
