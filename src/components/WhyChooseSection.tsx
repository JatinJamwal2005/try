import { CheckCircle } from "lucide-react";

const WhyChooseSection = () => {
  const reasons = [
    "7+ years of hands-on experience",
    "Associated with multiple national & international brands",
    "Strong vendor network with 10+ trusted agencies",
    "Quick turnaround — saving your time and energy",
    "Transparent, accountable, and client-first approach",
    "Unique FMS framework ensuring clarity at every stage",
  ];

  return (
    <section className="py-16 md:py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-8 md:mb-12 animate-fade-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Why Choose Trydye
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          {/* Reasons List */}
          <div className="space-y-4 md:space-y-6">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="flex items-start gap-3 md:gap-4 animate-slide-up px-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-accent flex-shrink-0 mt-1" />
                <p className="text-sm md:text-lg lg:text-xl text-primary-foreground/90 leading-relaxed">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;