import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

const HeroSection = () => {
  const highlights = [
    "7+ years of hands-on experience",
    "10+ trusted agency partnerships nationwide",
    "Complete project management from start to finish"
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-subtle">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
      
      {/* Animated Circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="container mx-auto px-4 relative z-10 py-8">
        <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-up">
            <span className="text-primary block">From Ideas to Execution</span>
            <span className="block text-xl sm:text-2xl md:text-4xl lg:text-5xl mt-2 md:mt-4 text-foreground/90">
              Your Trusted Project Consultancy Partner
            </span>
          </h1>
          
          {/* Sub-text */}
          <div className="max-w-3xl mx-auto animate-fade-up animation-delay-200 px-2">
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
              At Trydye Consultancy, we connect clients with the right vendors across the country, streamline execution, and deliver results faster. With 7+ years of experience and partnerships with 10+ renowned agencies, we save your time, reduce hassle, and ensure your projects run smoothly from start to finish.
            </p>
          </div>
          
          {/* Highlights */}
          <div className="space-y-3 md:space-y-4 animate-fade-up animation-delay-300 px-2">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-2 md:gap-3 text-muted-foreground"
                style={{ animationDelay: `${index * 100 + 300}ms` }}
              >
                <CheckCircle className="text-accent w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                <span className="text-xs sm:text-sm md:text-base lg:text-lg text-center">{highlight}</span>
              </div>
            ))}
          </div>
          
          {/* CTA Button */}
          <div className="animate-fade-up animation-delay-400 pt-4 md:pt-8">
            <Button 
              variant="cta" 
              size="lg" 
              className="group w-full sm:w-auto"
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              👉 Let's Build Together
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