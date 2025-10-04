import { Search, Handshake, BarChart3, CheckCircle } from "lucide-react";

const ApproachSection = () => {
  const steps = [
    {
      icon: Search,
      number: "01",
      title: "Understand & Align",
      description: "We listen to your needs and map out your project goals.",
    },
    {
      icon: Handshake,
      number: "02",
      title: "Match & Connect",
      description: "We bring the right vendors and agencies onboard.",
    },
    {
      icon: BarChart3,
      number: "03",
      title: "Execute & Monitor",
      description: "Using our FMS, we track every detail: progress, issues, and resolutions.",
    },
    {
      icon: CheckCircle,
      number: "04",
      title: "Deliver & Support",
      description: "Handover with clarity, quality, and client satisfaction.",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 animate-fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            How We Work
          </h2>
          <div className="section-divider"></div>
        </div>

        {/* Process Steps */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative text-center animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Connection Line (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary to-transparent"></div>
                )}
                
                {/* Step Card */}
                <div className="relative z-10">
                  <div className="bg-gradient-to-br from-accent to-accent-hover w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 shadow-lg">
                    <step.icon className="w-6 h-6 md:w-10 md:h-10 text-accent-foreground" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-primary/20 mb-2">
                    {step.number}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed px-2">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;