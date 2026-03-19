import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import WorkProcess from "@/components/WorkProcess";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Skills from "@/components/Skills";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Top gradient glow - more vibrant */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[140%] h-[700px]"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% -10%, hsl(40 30% 30% / 0.35) 0%, hsl(30 25% 20% / 0.15) 40%, transparent 70%)' }}
        />
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ 
            backgroundImage: `linear-gradient(hsl(45 20% 60%) 1px, transparent 1px), linear-gradient(90deg, hsl(45 20% 60%) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
        {/* Left accent glow - amber/warm */}
        <div 
          className="absolute top-1/4 -left-20 w-96 h-96 rounded-full blur-[100px]"
          style={{ background: 'hsl(35 40% 35% / 0.2)' }}
        />
        {/* Right accent glow - warm gold */}
        <div 
          className="absolute top-1/2 -right-20 w-96 h-96 rounded-full blur-[100px]"
          style={{ background: 'hsl(45 35% 30% / 0.18)' }}
        />
        {/* Bottom center glow */}
        <div 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[400px]"
          style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 100%, hsl(40 25% 25% / 0.2) 0%, transparent 70%)' }}
        />
      </div>
      
      <Navigation />
      <main className="relative">
        <Hero />
        <About />
        <Projects />
        <WorkProcess />
        <Testimonials />
        <Pricing />
        <Skills />
        <FAQ />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
