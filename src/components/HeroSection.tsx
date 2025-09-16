import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

const HeroSection = () => {
  const highlights = [
    "8+ years of industry expertise",
    "10+ agency partnerships pan-India",
    "Design | Development | Business Growth | Kiosks | Events | Execution"
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-subtle">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
      
      {/* Animated Circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-up">
            <span className="text-primary">TRYDYE</span>
            <span className="block text-2xl md:text-4xl lg:text-5xl mt-4 text-foreground/90">
              From Ideas to Execution.
            </span>
          </h1>
          
          {/* Highlights */}
          <div className="space-y-4 animate-fade-up animation-delay-200">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-3 text-muted-foreground"
                style={{ animationDelay: `${index * 100 + 200}ms` }}
              >
                <CheckCircle className="text-accent w-5 h-5 flex-shrink-0" />
                <span className="text-sm md:text-base lg:text-lg">{highlight}</span>
              </div>
            ))}
          </div>
          
          {/* CTA Button */}
          <div className="animate-fade-up animation-delay-400 pt-8">
            <Button variant="cta" size="lg" className="group">
              Let's Connect
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary/50 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;