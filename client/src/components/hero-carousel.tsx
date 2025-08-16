import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

interface HeroCarouselProps {
  onBookingClick: () => void;
}

export default function HeroCarousel({ onBookingClick }: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
      title: "Live Luxuriously",
      subtitle: "Comfortable and affordable rooms available 24/7"
    },
    {
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
      title: "Modern Facilities",
      subtitle: "Fully equipped hostel with all modern amenities"
    },
    {
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
      title: "Prime Location",
      subtitle: "Located near Manipal University Jaipur for easy access"
    },
    {
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
      title: "Student Community",
      subtitle: "Join a vibrant community of students from around the world"
    }
  ];

  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden" data-testid="hero-carousel">
      {/* Slide Container */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url('${slide.image}')` }}
            />
            <div className="absolute inset-0 bg-black bg-opacity-50" />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 text-white hover:bg-white/20 h-12 w-12"
        onClick={prevSlide}
        data-testid="hero-prev-slide"
      >
        <ChevronLeft size={32} />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 text-white hover:bg-white/20 h-12 w-12"
        onClick={nextSlide}
        data-testid="hero-next-slide"
      >
        <ChevronRight size={32} />
      </Button>

      {/* Slide Indicators */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
            onClick={() => goToSlide(index)}
            data-testid={`hero-indicator-${index}`}
          />
        ))}
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6" data-testid="hero-title">
          {slides[currentSlide].title}
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200" data-testid="hero-description">
          {slides[currentSlide].subtitle}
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
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce z-20" data-testid="scroll-indicator">
        <ChevronDown size={32} />
      </div>
    </section>
  );
}