import { Check, ArrowRight, Globe } from "lucide-react";
import { useCurrency } from "@/hooks/useCurrency";

const Pricing = () => {
  const { formatPrice, loading } = useCurrency();

  const pricingPlans = [
    {
      name: "Landing Pages",
      price: formatPrice('landing'),
      priceNote: "starting from",
      description: "Perfect for personal projects or small businesses",
      features: [
        "Single page design",
        "Mobile responsive",
        "Contact form",
        "Basic SEO setup",
      ],
    },
    {
      name: "Business Websites",
      price: formatPrice('business'),
      priceNote: "starting from",
      description: "Multi-page websites for established businesses",
      features: [
        "Up to 5 pages",
        "Mobile responsive",
        "Contact integration",
        "SEO optimized",
        "Analytics setup",
      ],
      highlighted: true,
    },
    {
      name: "Custom Projects",
      price: formatPrice('custom'),
      priceNote: "",
      description: "Complex applications and custom requirements",
      features: [
        "Custom functionality",
        "API integrations",
        "Database setup",
        "Ongoing support",
      ],
    },
  ];

  return (
    <section id="pricing" className="section-padding section-container">
      <div className="mb-12">
        <p className="text-muted-foreground font-mono text-sm tracking-wide mb-4">
          // pricing
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Transparent Pricing
        </h2>
        <p className="text-muted-foreground mt-4 max-w-xl">
          Clear, upfront pricing. Final cost depends on project scope and requirements.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6">
        {pricingPlans.map((plan) => (
          <div
            key={plan.name}
            className={`card-base p-6 md:p-8 flex flex-col ${
              plan.highlighted
                ? "border-accent/50 bg-accent/5"
                : ""
            }`}
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                {plan.priceNote && (
                  <span className="text-sm text-muted-foreground">
                    {plan.priceNote}
                  </span>
                )}
                <span className={`text-3xl font-semibold ${loading ? 'animate-pulse' : ''}`}>
                  {plan.price}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {plan.description}
              </p>
            </div>
            
            <ul className="space-y-3 flex-1">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-foreground/90"
                >
                  <Check className="w-4 h-4 text-accent flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            
            <a
              href="#contact"
              className={`mt-6 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all text-sm ${
                plan.highlighted
                  ? "bg-accent text-accent-foreground hover:opacity-90"
                  : "border border-border hover:bg-card-hover hover:border-muted-foreground/30"
              }`}
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mt-8">
        <Globe className="w-4 h-4" />
        <span>Prices are shown in your local currency. Final pricing depends on project scope.</span>
      </div>
    </section>
  );
};

export default Pricing;
