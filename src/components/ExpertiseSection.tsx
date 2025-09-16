import { Palette, TrendingUp, Calendar, Rocket, Home } from "lucide-react";

const ExpertiseSection = () => {
  const services = [
    {
      icon: Palette,
      title: "Design & Development",
      description: "From creative concepts to full-scale development, practical, scalable, future-ready.",
    },
    {
      icon: TrendingUp,
      title: "Business Development Consultancy",
      description: "Unlock growth by connecting with the right markets, partners, and strategies.",
    },
    {
      icon: Calendar,
      title: "Events & Activations",
      description: "Engaging activations, launches, campaigns that amplify visibility.",
    },
    {
      icon: Rocket,
      title: "Project Execution & Delivery",
      description: "End-to-end execution with strong agency network, timely delivery, and quality.",
    },
    {
      icon: Home,
      title: "Residential Expertise: Nadeem Syed",
      description: "Premium, elegant, and functional residential interiors tailored to modern living.",
    },
  ];

  return (
    <section id="expertise" className="py-20 md:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Expertise
          </h2>
          <p className="text-xl text-muted-foreground">
            We don't just offer services — we offer possibilities.
          </p>
          <div className="section-divider"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-gradient-to-br from-accent to-accent-hover w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground">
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