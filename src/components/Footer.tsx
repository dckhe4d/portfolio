const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="section-container py-8 border-t border-border">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span>Created for students, by students</span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline">Open-source • Community-driven</span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#projects" className="hover:text-foreground transition-colors">
            Projects
          </a>
          <a href="#pricing" className="hover:text-foreground transition-colors">
            Pricing
          </a>
          <a href="#contact" className="hover:text-foreground transition-colors">
            Contact
          </a>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-border/50 text-center text-xs text-muted-foreground/70">
        <p className="md:hidden">Open-source • Community-driven</p>
        <p className="mt-2 md:mt-0">© {currentYear} Om Dwivedi</p>
      </div>
    </footer>
  );
};

export default Footer;
