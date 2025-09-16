import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const PortfolioSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const projects = [
    {
      title: "QSR Outlets",
      description: "End-to-end fit-outs with efficient rollout timelines",
      image: "/api/placeholder/600/400",
      location: "Multiple Cities",
      color: "from-orange-400 to-red-500",
    },
    {
      title: "Retail Stores",
      description: "Design + Development + Execution for fashion & lifestyle brands",
      image: "/api/placeholder/600/400",
      location: "Bangalore, Mumbai",
      color: "from-blue-400 to-purple-500",
    },
    {
      title: "Kiosks",
      description: "Smart, compact, and brand-focused designs for malls & high-footfall areas",
      image: "/api/placeholder/600/400",
      location: "Pan India",
      color: "from-green-400 to-teal-500",
    },
    {
      title: "Events & Activations",
      description: "Brand promotions and launches across major cities",
      image: "/api/placeholder/600/400",
      location: "Delhi, Hyderabad",
      color: "from-pink-400 to-rose-500",
    },
    {
      title: "Residential Projects",
      description: "Premium and functional interiors",
      image: "/api/placeholder/600/400",
      location: "Bangalore",
      color: "from-indigo-400 to-blue-500",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Previous Work
          </h2>
          <p className="text-xl text-muted-foreground">
            Projects we've delivered successfully
          </p>
          <div className="section-divider"></div>
        </div>

        {/* Carousel */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Main Slide */}
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${projects[currentSlide].color} opacity-90`}
              ></div>
              <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12 text-white">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5" />
                  <span className="text-sm font-medium">{projects[currentSlide].location}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-3">
                  {projects[currentSlide].title}
                </h3>
                <p className="text-lg md:text-xl text-white/90">
                  {projects[currentSlide].description}
                </p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "w-8 bg-accent"
                    : "bg-muted hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;