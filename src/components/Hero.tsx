import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center section-container">
      <div className="space-y-6 animate-fade-up">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-muted-foreground">Available for freelance work & internships</span>
        </div>
        
        <p className="text-muted-foreground font-mono text-sm tracking-wide">
          developer / builder
        </p>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-tight">
          Om Dwivedi
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
          Building clean, functional websites. Currently pursuing BTech CSE, 
          focused on shipping real projects that solve real problems.
        </p>
        
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-accent-foreground font-medium rounded-lg transition-all hover:opacity-90"
          >
            <Sparkles className="w-4 h-4" />
            Get a Quote
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-medium rounded-lg transition-all hover:opacity-90"
          >
            View Projects
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-foreground font-medium rounded-lg transition-all hover:bg-card hover:border-muted-foreground/30"
          >
            Contact Me
          </a>
        </div>
      </div>
      
      <a
        href="#about"
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors animate-fade-in"
        style={{ animationDelay: "0.6s" }}
      >
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </a>
    </section>
  );
};

export default Hero;
