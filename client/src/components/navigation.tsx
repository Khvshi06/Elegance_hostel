import { useState } from "react";
import { Menu, X, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  onBookingClick: () => void;
}

export default function Navigation({ onBookingClick }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const handleBookingClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onBookingClick();
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-elegance-navy" data-testid="logo">
              <Home className="inline mr-2" size={24} />
              Elegance Hostel
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-elegance-navy hover:text-elegance-gold px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-elegance-gray hover:text-elegance-gold px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="text-elegance-gray hover:text-elegance-gold px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-services"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection("gallery")}
                className="text-elegance-gray hover:text-elegance-gold px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-gallery"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-elegance-gray hover:text-elegance-gold px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-contact"
              >
                Contact
              </button>
              <Button
                onClick={handleBookingClick}
                className="bg-elegance-navy text-white hover:bg-blue-800 transition-colors"
                data-testid="nav-book-now"
              >
                Book Now
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-elegance-navy hover:text-elegance-gold"
              data-testid="mobile-menu-button"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden" data-testid="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <button 
                onClick={() => scrollToSection("home")}
                className="text-elegance-navy block px-3 py-2 text-sm font-medium w-full text-left"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-elegance-gray block px-3 py-2 text-sm font-medium w-full text-left"
                data-testid="mobile-nav-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="text-elegance-gray block px-3 py-2 text-sm font-medium w-full text-left"
                data-testid="mobile-nav-services"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection("gallery")}
                className="text-elegance-gray block px-3 py-2 text-sm font-medium w-full text-left"
                data-testid="mobile-nav-gallery"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-elegance-gray block px-3 py-2 text-sm font-medium w-full text-left"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
              <Button
                onClick={handleBookingClick}
                className="bg-elegance-navy text-white block px-3 py-2 text-sm font-medium w-full"
                data-testid="mobile-nav-book-now"
              >
                Book Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
