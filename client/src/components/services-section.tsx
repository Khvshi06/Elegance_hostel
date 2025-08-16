import { 
  Dumbbell, 
  Utensils, 
  Shirt, 
  Fan, 
  Wifi, 
  Bed, 
  Bus, 
  Shield, 
  Droplets, 
  Gamepad2, 
  Trees,
  Snowflake
} from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Dumbbell,
      title: "In-House",
      subtitle: "Gym"
    },
    {
      icon: Utensils,
      title: "Freshly Cooked",
      subtitle: "Meals"
    },
    {
      icon: Shirt,
      title: "Professional",
      subtitle: "Laundry"
    },
    {
      icon: Fan,
      title: "Daily",
      subtitle: "Housekeeping"
    },
    {
      icon: Wifi,
      title: "High-Speed",
      subtitle: "Wifi"
    },
    {
      icon: Bed,
      title: "Neat and Clean",
      subtitle: "Rooms"
    },
    {
      icon: Bus,
      title: "College",
      subtitle: "Pick & Drop"
    },
    {
      icon: Shield,
      title: "24x7",
      subtitle: "Security Available"
    },
    {
      icon: Droplets,
      title: "R.O",
      subtitle: "Water"
    },
    {
      icon: Gamepad2,
      title: "Gaming",
      subtitle: "& Play Area"
    },
    {
      icon: Trees,
      title: "Garden",
      subtitle: "Area"
    },
    {
      icon: Snowflake,
      title: "AC",
      subtitle: "Rooms"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-elegance-navy mb-4" data-testid="services-title">
            Our Premium Services
          </h2>
          <p className="text-xl text-elegance-gray" data-testid="services-description">
            Everything you need for comfortable living
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow group text-center"
                data-testid={`service-${index}`}
              >
                <div className="w-12 h-12 bg-elegance-navy bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-opacity-20 transition-colors">
                  <IconComponent className="text-elegance-navy" size={20} />
                </div>
                <h3 className="font-semibold text-elegance-navy text-sm leading-tight" data-testid={`service-title-${index}`}>
                  {service.title}
                </h3>
                <p className="text-elegance-navy font-medium text-sm" data-testid={`service-subtitle-${index}`}>
                  {service.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
