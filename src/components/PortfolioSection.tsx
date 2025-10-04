const PortfolioSection = () => {
  const clients = [
    {
      name: "Gynoveda",
      logo: "https://via.placeholder.com/150x80/4F46E5/FFFFFF?text=Gynoveda",
      description: "Women's health and wellness brand"
    },
    {
      name: "Mokobara",
      logo: "https://via.placeholder.com/150x80/059669/FFFFFF?text=Mokobara",
      description: "Luggage and travel accessories"
    },
    {
      name: "Apollo Pharmacy",
      logo: "https://via.placeholder.com/150x80/DC2626/FFFFFF?text=Apollo",
      description: "Healthcare and pharmacy chain"
    },
    {
      name: "MyOP",
      logo: "https://via.placeholder.com/150x80/7C3AED/FFFFFF?text=MyOP",
      description: "Optical and eyewear solutions"
    },
    {
      name: "Solethreads",
      logo: "https://via.placeholder.com/150x80/F59E0B/FFFFFF?text=Solethreads",
      description: "Footwear and lifestyle brand"
    },
    {
      name: "Blissclub",
      logo: "https://via.placeholder.com/150x80/EC4899/FFFFFF?text=Blissclub",
      description: "Women's activewear and lifestyle"
    },
  ];

  return (
    <section id="portfolio" className="py-16 md:py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 animate-fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Trusted By
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground px-2">
            We've worked with leading retail brands, QSR outlets, fashion & lifestyle companies, and luxury spaces. Partnering with 10+ renowned agencies, we bring the right mix of expertise and local presence to every project.
          </p>
          <div className="section-divider"></div>
        </div>

        {/* Client Logos Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 lg:gap-8">
            {clients.map((client, index) => (
              <div
                key={index}
                className="bg-card p-4 md:p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-up flex flex-col items-center justify-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-12 md:w-24 md:h-16 mb-3 md:mb-4 flex items-center justify-center">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <h3 className="text-xs md:text-sm font-semibold text-foreground text-center mb-1">
                  {client.name}
                </h3>
                <p className="text-xs text-muted-foreground text-center leading-tight">
                  {client.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;