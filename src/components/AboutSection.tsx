const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-8 md:mb-12 animate-fade-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
              About Us
            </h2>
            <div className="section-divider"></div>
          </div>

          {/* Content */}
          <div className="space-y-4 md:space-y-6 text-base md:text-lg text-foreground/80 leading-relaxed animate-fade-up animation-delay-200 px-2">
            <p className="text-lg md:text-xl font-semibold text-primary mb-4 md:mb-6">
              We're not just consultants — we're your extended project management team.
            </p>
            
            <p>
              For over 7 years, Trydye Consultancy has partnered with leading brands across retail, QSR, luxury, and commercial spaces. Our network of 10+ top agencies and vendors nationwide gives us the agility to execute projects quickly, while ensuring quality and accountability.
            </p>
            
            <p>
              <span className="font-semibold text-accent">What makes us different?</span><br/>
              Our in-house FMS (Follow-up & Management System) — a structured way to handle execution, timelines, responsibilities, challenges, and follow-ups in real-time. This ensures complete transparency and clarity for clients, site engineers, project managers, and vendors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;