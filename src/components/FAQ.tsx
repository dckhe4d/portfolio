import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does a website take?",
    answer: "A landing page typically takes 3-5 days, while a multi-page business website takes 1-2 weeks. Timeline depends on project complexity, content readiness, and feedback turnaround.",
  },
  {
    question: "Do you offer revisions?",
    answer: "Yes! All projects include 2-3 rounds of revisions to ensure you're completely satisfied. I work closely with you throughout the process to get things right.",
  },
  {
    question: "Do you provide deployment & support?",
    answer: "Absolutely. I handle complete deployment, domain setup assistance, and provide post-launch support. For ongoing maintenance, we can discuss a support plan that fits your needs.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="section-padding section-container">
      <div className="mb-12">
        <p className="text-muted-foreground font-mono text-sm tracking-wide mb-4">
          // faq
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Common Questions
        </h2>
      </div>
      
      <div className="max-w-2xl">
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="card-base px-6 border rounded-lg"
            >
              <AccordionTrigger className="text-left font-medium hover:no-underline py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
