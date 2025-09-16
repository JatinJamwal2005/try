import { Lightbulb, Wrench, Users, Link, Package } from "lucide-react";

const ApproachSection = () => {
  const steps = [
    {
      icon: Lightbulb,
      number: "01",
      title: "Design",
      description: "Creative concepts tailored to your vision",
    },
    {
      icon: Wrench,
      number: "02",
      title: "Develop",
      description: "Plan and build with precision",
    },
    {
      icon: Users,
      number: "03",
      title: "Consult",
      description: "Strategize for growth & expansion",
    },
    {
      icon: Link,
      number: "04",
      title: "Coordinate",
      description: "Work with the right partners",
    },
    {
      icon: Package,
      number: "05",
      title: "Deliver",
      description: "Execute and handover with quality",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Approach
          </h2>
          <div className="section-divider"></div>
        </div>

        {/* Process Steps */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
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
                  <div className="bg-gradient-to-br from-accent to-accent-hover w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <step.icon className="w-10 h-10 text-accent-foreground" />
                  </div>
                  <div className="text-3xl font-bold text-primary/20 mb-2">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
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