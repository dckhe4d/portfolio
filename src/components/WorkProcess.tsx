import { MessageSquare, PenTool, Code, HeadphonesIcon } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Understand",
    description: "We discuss your goals, audience, and requirements in detail.",
  },
  {
    icon: PenTool,
    title: "Design & Plan",
    description: "I create a clear roadmap and design mockups for approval.",
  },
  {
    icon: Code,
    title: "Develop & Deploy",
    description: "Building your site with clean code and deploying it live.",
  },
  {
    icon: HeadphonesIcon,
    title: "Review & Support",
    description: "Final review, revisions, and ongoing support as needed.",
  },
];

const WorkProcess = () => {
  return (
    <section id="process" className="section-padding section-container">
      <div className="mb-12">
        <p className="text-muted-foreground font-mono text-sm tracking-wide mb-4">
          // how i work
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Work Process
        </h2>
        <p className="text-muted-foreground mt-4 max-w-xl">
          A clear, collaborative approach to bring your vision to life.
        </p>
      </div>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="card-base p-6 relative group hover:border-accent/30 transition-all"
          >
            <div className="absolute top-4 right-4 text-4xl font-bold text-muted-foreground/10 group-hover:text-accent/20 transition-colors">
              0{index + 1}
            </div>
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
              <step.icon className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-semibold mb-2">{step.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkProcess;
