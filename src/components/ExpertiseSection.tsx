import { Search, Settings, BarChart3, Handshake } from "lucide-react";

const ExpertiseSection = () => {
  const services = [
    {
      icon: Search,
      title: "Project Consultancy",
      description: "We help brands find the right vendors and agencies nationwide, tailored to each project's unique requirements.",
    },
    {
      icon: Settings,
      title: "Execution Management",
      description: "From design approvals to site handovers, we oversee every step, ensuring timelines and budgets are maintained.",
    },
    {
      icon: BarChart3,
      title: "FMS Advantage (Our USP)",
      description: "Our custom-built FMS tracks daily work progress, delays, challenges, and resolutions — giving clients total visibility and confidence.",
    },
    {
      icon: Handshake,
      title: "Vendor Partnerships",
      description: "We connect you to trusted vendors and agencies, already tested across multiple projects and industries.",
    },
  ];

  return (
    <section id="expertise" className="py-16 md:py-20 lg:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 animate-fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Services
          </h2>
          <div className="section-divider"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card p-6 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-gradient-to-br from-accent to-accent-hover w-12 h-12 md:w-16 md:h-16 rounded-lg flex items-center justify-center mb-4 md:mb-6">
                <service.icon className="w-6 h-6 md:w-8 md:h-8 text-accent-foreground" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;