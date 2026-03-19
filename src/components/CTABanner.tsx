import { ArrowRight, MessageCircle } from "lucide-react";

const CTABanner = () => {
  return (
    <section className="section-padding section-container">
      <div className="card-base p-8 md:p-12 bg-gradient-to-br from-accent/10 via-background to-accent/5 border-accent/20 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto mb-8">
          Let's discuss your ideas and turn them into a reality. 
          Get a free quote or just start a conversation.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-medium rounded-lg transition-all hover:opacity-90"
          >
            Get a Quote
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="https://wa.me/919717240275"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border font-medium rounded-lg transition-all hover:bg-card hover:border-muted-foreground/30"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
