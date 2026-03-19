import { Mail, ArrowUpRight, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding section-container">
      <div className="card-base p-8 md:p-12 text-center max-w-2xl mx-auto">
        <p className="text-muted-foreground font-mono text-sm tracking-wide mb-4">
          // contact
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
          Let's Build Something
        </h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Reach out for projects, collaborations, or opportunities. 
          I'm always open to discussing new ideas.
        </p>
        
        <div className="space-y-4">
          <div className="text-foreground">
            <p className="text-lg font-medium">Om Dwivedi</p>
          </div>
          
          <a
            href="mailto:omiquitt@gmail.com"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors group"
          >
            <Mail className="w-5 h-5" />
            <span className="link-underline">omiquitt@gmail.com</span>
            <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </a>
          
          <a
            href="https://wa.me/919717240275"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors group"
          >
            <Phone className="w-5 h-5" />
            <span className="link-underline">+91 9717240275</span>
            <span className="text-xs text-muted-foreground">(WhatsApp)</span>
            <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </a>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border">
          <a
            href="mailto:omiquitt@gmail.com?subject=Project%20Inquiry"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg transition-all hover:opacity-90"
          >
            Start a Conversation
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
