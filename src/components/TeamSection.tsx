import { Database, Users, TrendingUp, Settings, User } from "lucide-react";

const TeamSection = () => {
  const team = [
    {
      name: "MIS (Management Information Systems)",
      role: "Data & Reporting",
      description: "Keeping data, reporting, and project metrics clear & accurate",
      icon: Database,
      gradient: "from-blue-400 to-indigo-600",
    },
    {
      name: "CRM (Client Relationship Management)",
      role: "Client Relations",
      description: "Ensuring smooth communication and long-term client satisfaction",
      icon: Users,
      gradient: "from-green-400 to-teal-600",
    },
    {
      name: "Business Development",
      role: "Growth & Partnerships",
      description: "Growing partnerships, identifying opportunities, and expanding networks",
      icon: TrendingUp,
      gradient: "from-purple-400 to-pink-600",
    },
    {
      name: "Execution & Site Coordination",
      role: "Project Management",
      description: "Ensuring daily updates, vendor coordination, and smooth handovers",
      icon: Settings,
      gradient: "from-orange-400 to-red-600",
    },
    {
      name: "Consultancy & Strategy",
      role: "Led by Shahzar",
      description: "Steering the team with vision and experience",
      icon: User,
      gradient: "from-indigo-400 to-blue-600",
    },
  ];

  return (
    <section id="team" className="py-16 md:py-20 lg:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 animate-fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Teams
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground px-2">
            Behind Trydye Consultancy is a dedicated 5-member team, led by Shahzar. We combine expertise, passion, and a client-first mindset to ensure every project succeeds.
          </p>
          <div className="section-divider"></div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 md:gap-8 max-w-7xl mx-auto">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient Header */}
              <div className={`h-24 md:h-32 bg-gradient-to-br ${member.gradient} relative`}>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                  <div className="w-16 h-16 md:w-24 md:h-24 bg-background rounded-full flex items-center justify-center shadow-lg">
                    <member.icon className="w-8 h-8 md:w-12 md:h-12 text-primary" />
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="pt-10 md:pt-14 pb-6 md:pb-8 px-4 md:px-6 text-center">
                <h3 className="text-sm md:text-lg lg:text-xl font-bold text-foreground mb-2">
                  {member.name}
                </h3>
                <p className="text-accent font-semibold mb-3 md:mb-4 text-xs md:text-sm">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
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