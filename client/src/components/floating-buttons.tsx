import { UserPlus, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingButtonsProps {
  onBookingClick: () => void;
  onRegistrationClick: () => void;
}

export default function FloatingButtons({ onBookingClick, onRegistrationClick }: FloatingButtonsProps) {
  return (
    <div className="fixed bottom-6 right-6 space-y-3 z-40" data-testid="floating-buttons">
      <Button
        onClick={onRegistrationClick}
        className="bg-elegance-gold text-elegance-navy w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-shadow p-0"
        data-testid="floating-registration-button"
      >
        <UserPlus size={24} />
      </Button>
      <Button
        onClick={onBookingClick}
        className="bg-elegance-navy text-white w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-shadow p-0"
        data-testid="floating-booking-button"
      >
        <CalendarCheck size={24} />
      </Button>
    </div>
  );
}
