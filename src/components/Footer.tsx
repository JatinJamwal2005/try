import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary-hover text-primary-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-sm text-primary-foreground/80 flex items-center justify-center gap-1">
            © 2024 TRYDYE. Crafted with
            <Heart className="w-4 h-4 text-accent fill-accent" />
            in Bengaluru
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;