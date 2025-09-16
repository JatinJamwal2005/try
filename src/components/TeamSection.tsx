import { User, Briefcase, Cpu } from "lucide-react";

const TeamSection = () => {
  const team = [
    {
      name: "Shahzar Usmani",
      role: "Strategy Consultant & Business Development",
      description: "Focused on partnerships, growth strategies, and client relationships.",
      icon: Briefcase,
      gradient: "from-blue-400 to-indigo-600",
    },
    {
      name: "Nadeem Syed",
      role: "Vendor Relationship Management",
      description: "Expert in vendor coordination and ensuring seamless project execution.",
      icon: User,
      gradient: "from-green-400 to-teal-600",
    },
    {
      name: "Arsalan Ahmad",
      role: "Tech Expert",
      description: "Bringing digital tools, automation, and smart solutions into design & delivery.",
      icon: Cpu,
      gradient: "from-purple-400 to-pink-600",
    },
  ];

  return (
    <section id="team" className="py-20 md:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Team
          </h2>
          <p className="text-xl text-muted-foreground">
            The minds behind Trydye's success
          </p>
          <div className="section-divider"></div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient Header */}
              <div className={`h-32 bg-gradient-to-br ${member.gradient} relative`}>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                  <div className="w-24 h-24 bg-background rounded-full flex items-center justify-center shadow-lg">
                    <member.icon className="w-12 h-12 text-primary" />
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="pt-14 pb-8 px-6 text-center">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {member.name}
                </h3>
                <p className="text-accent font-semibold mb-4">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-sm">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;