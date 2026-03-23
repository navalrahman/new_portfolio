import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <main className="relative z-0 min-h-screen">
      {/* Premium cursor for desktop */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      <Navbar />

      <div className="flex flex-col">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>

      {/* Background grain noise effect already handled in globals.css */}
    </main>
  );
}
