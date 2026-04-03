import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Play, Pause } from "lucide-react";

import video1 from '../Assets/1.mp4';

interface HeroSectionProps {
  onBookingClick: () => void;
}

export default function HeroSection({ onBookingClick }: HeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source 
          src='video1' 
          type="video/mp4" 
        />
        Your browser does not support the video tag.
      </video>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50" />
      
      {/* Video Control Button */}
      <button
        onClick={toggleVideo}
        className="absolute bottom-24 right-8 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm transition-all"
        aria-label={isPlaying ? "Pause Video" : "Play Video"}
      >
        {isPlaying ? <Pause size={24} /> : <Play size={24} />}
      </button>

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