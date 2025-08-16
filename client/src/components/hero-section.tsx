import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

interface HeroSectionProps {
  onBookingClick: () => void;
}

export default function HeroSection({ onBookingClick }: HeroSectionProps) {
  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center" data-testid="hero-section">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      />
      <div className="absolute inset-0 bg-black bg-opacity-50" />
      
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6" data-testid="hero-title">
          Live Luxuriously
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200" data-testid="hero-description">
          Comfortable and affordable rooms available 24/7 near Manipal University Jaipur
        </p>
        <div className="space-x-4">
          <Button
            onClick={onBookingClick}
            className="bg-elegance-gold text-elegance-navy px-8 py-3 hover:bg-yellow-400 transition-colors font-semibold"
            data-testid="hero-book-room"
          >
            Book Your Room
          </Button>
          <Button
            onClick={scrollToServices}
            variant="outline"
            className="border-2 border-white text-white px-8 py-3 hover:bg-white hover:text-elegance-navy transition-colors font-semibold"
            data-testid="hero-explore-services"
          >
            Explore Services
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce" data-testid="scroll-indicator">
        <ChevronDown size={32} />
      </div>
    </section>
  );
}
