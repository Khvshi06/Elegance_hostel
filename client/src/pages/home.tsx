import Navigation from "@/components/navigation";
import HeroCarousel from "@/components/hero-carousel";
import KeyHighlights from "@/components/key-highlights";
import VideoShowcase from "@/components/video-showcase";
import ServicesSection from "@/components/services-section";
import PhotoGallery from "@/components/photo-gallery";
import TestimonialsSection from "@/components/testimonials-section";
import AboutSection from "@/components/about-section";
import ContactSection from "@/components/contact-section";
import BookingModal from "@/components/booking-modal";
import RegistrationModal from "@/components/registration-modal";
import Footer from "@/components/footer";
import FloatingButtons from "@/components/floating-buttons";
import { useState } from "react";

export default function Home() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);

  const handleOpenBookingModal = () => setIsBookingModalOpen(true);
  const handleCloseBookingModal = () => setIsBookingModalOpen(false);
  
  const handleOpenRegistrationModal = () => setIsRegistrationModalOpen(true);
  const handleCloseRegistrationModal = () => setIsRegistrationModalOpen(false);

  return (
    <div className="min-h-screen">
      <Navigation onBookingClick={handleOpenBookingModal} />
      
      <main>
        <HeroCarousel onBookingClick={handleOpenBookingModal} />
        <KeyHighlights />
        <VideoShowcase />
        <ServicesSection />
        <PhotoGallery />
        <TestimonialsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
      
      <FloatingButtons 
        onBookingClick={handleOpenBookingModal}
        onRegistrationClick={handleOpenRegistrationModal}
      />

      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={handleCloseBookingModal} 
      />
      
      <RegistrationModal 
        isOpen={isRegistrationModalOpen} 
        onClose={handleCloseRegistrationModal} 
      />
    </div>
  );
}
