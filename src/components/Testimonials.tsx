import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Om delivered exactly what we needed for our clinic website. Clean design, fast delivery, and he understood our requirements perfectly from the start.",
    name: "Dr. Nihal Yadav",
    role: "Amayra Dental Clinic",
  },
  {
    quote: "Professional work and great communication throughout the project. The website looks modern and works flawlessly on all devices.",
    name: "Rahul Verma",
    role: "BEL POSTO Cafe",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding section-container">
      <div className="mb-12">
        <p className="text-muted-foreground font-mono text-sm tracking-wide mb-4">
          // testimonials
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          What Clients Say
        </h2>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.name}
            className="card-base p-6 md:p-8 relative"
          >
            <Quote className="w-8 h-8 text-accent/30 absolute top-6 right-6" />
            <blockquote className="text-foreground/90 leading-relaxed mb-6 pr-8">
              "{testimonial.quote}"
            </blockquote>
            <div className="border-t border-border pt-4">
              <p className="font-medium">{testimonial.name}</p>
              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
