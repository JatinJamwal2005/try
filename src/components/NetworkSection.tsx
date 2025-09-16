import { Network, Building2, Palette, Calendar } from "lucide-react";

const NetworkSection = () => {
  const partners = [
    {
      icon: Palette,
      title: "Design & Interior Development",
    },
    {
      icon: Building2,
      title: "Civil & MEP Works",
    },
    {
      icon: Calendar,
      title: "Event Management & Activations",
    },
    {
      icon: Network,
      title: "Branding & Marketing Solutions",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Network
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We proudly partner with 10+ agencies pan-India, specializing in:
          </p>
          <div className="section-divider"></div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-gradient-to-br from-primary to-primary-hover w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <partner.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground">
                {partner.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          <div className="text-center animate-fade-up">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2">10+</div>
            <p className="text-muted-foreground">Agency Partners</p>
          </div>
          <div className="text-center animate-fade-up animation-delay-100">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2">8+</div>
            <p className="text-muted-foreground">Years Experience</p>
          </div>
          <div className="text-center animate-fade-up animation-delay-200">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2">50+</div>
            <p className="text-muted-foreground">Projects Delivered</p>
          </div>
          <div className="text-center animate-fade-up animation-delay-300">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2">15+</div>
            <p className="text-muted-foreground">Cities Covered</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NetworkSection;