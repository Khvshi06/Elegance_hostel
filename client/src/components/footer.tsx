import { Home, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Gallery", id: "gallery" },
  ];

  const services = [
    "24/7 Security",
    "High-Speed WiFi",
    "Fitness Center",
    "College Transport",
  ];

  return (
    <footer className="bg-elegance-navy text-white py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div data-testid="footer-brand">
            <div className="text-2xl font-bold mb-4">
              <Home className="inline mr-2" size={24} />
              Elegance Hostel
            </div>
            <p className="text-gray-300 mb-4" data-testid="footer-description">
              Premium student accommodation near Manipal University Jaipur with modern facilities and comfortable living.
            </p>
            <div className="flex space-x-4" data-testid="footer-social">
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="social-facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="social-instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="social-twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div data-testid="footer-quick-links">
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-white transition-colors"
                    data-testid={`footer-link-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div data-testid="footer-services">
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-gray-300" data-testid={`footer-service-${index}`}>
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div data-testid="footer-contact">
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p data-testid="footer-phone-1">📞 +91 9829033501</p>
              <p data-testid="footer-phone-2">📞 +91 8905969068</p>
              <p data-testid="footer-address">
                📍 Near Dehmi Panchayat, Manipal University Jaipur Link road
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center" data-testid="footer-copyright">
          <p className="text-gray-300">
            &copy; 2024 Elegance Hostel. All rights reserved. Created with ❤️ by{" "}
            <a 
              href="https://www.stackguru.in/" 
              className="text-elegance-gold hover:underline"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-stackguru-link"
            >
              StackGuru
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
