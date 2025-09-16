import { CheckCircle } from "lucide-react";

const WhyChooseSection = () => {
  const reasons = [
    "8+ years of consulting & project management experience",
    "Strong network of 10+ specialized agencies pan-India",
    "Comprehensive expertise: Design → Development → Kiosks → Execution",
    "Flexible, client-first approach",
    "Proven success with retail, QSR, kiosks, lifestyle, and residential projects",
  ];

  return (
    <section className="py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Why Choose Trydye
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          {/* Reasons List */}
          <div className="space-y-6">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="flex items-start gap-4 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <p className="text-lg md:text-xl text-primary-foreground/90">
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