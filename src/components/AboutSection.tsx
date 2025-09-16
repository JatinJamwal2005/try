const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
              About Us
            </h2>
            <div className="section-divider"></div>
          </div>

          {/* Content */}
          <div className="space-y-6 text-lg text-foreground/80 leading-relaxed animate-fade-up animation-delay-200">
            <p>
              At Trydye, we believe every project is more than just a task — it's an opportunity to create something meaningful, lasting, and impactful. Every successful outcome begins with a strong foundation of design, strategy, and the right partnerships, and that's exactly what we deliver.
            </p>
            
            <p>
              Trydye brings together design, development, business consulting, kiosks, events, and execution under one dynamic umbrella. We don't just manage projects — we help brands bring their vision to life with creativity, precision, and care.
            </p>
            
            <p>
              With a network of <span className="font-semibold text-accent">10+ trusted agencies across India</span>, we have the strength and flexibility to choose the most skilled team for every project. Whether it's building a new retail space, expanding into new markets, rolling out kiosks, or organizing events that spark attention, we ensure that each detail is handled with commitment and enthusiasm.
            </p>
            
            <p className="text-xl font-semibold text-primary">
              Our goal is simple yet powerful: to combine fresh ideas, reliable execution, and quality delivery so that every client feels confident and excited about the journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;