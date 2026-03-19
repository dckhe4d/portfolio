const About = () => {
  return (
    <section id="about" className="section-padding section-container">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-muted-foreground font-mono text-sm tracking-wide mb-4">
            // about
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Learn by building,<br />
            <span className="text-muted-foreground">ship by doing.</span>
          </h2>
        </div>
        
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            I'm a 3rd year BTech Computer Science student who believes the best way 
            to learn is by building things that actually work and serve real users.
          </p>
          <p>
            My focus is on creating clean, functional websites — nothing flashy, 
            just practical solutions that get the job done. Every project in my 
            portfolio is either deployed or in active development.
          </p>
          <p className="text-foreground font-medium">
            Currently available for freelance projects and collaborations.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
