import gymImg from '../Assets/gym2-16-9.jpg.jpeg';
import roomImg from '../Assets/24-3.jpg';
import foodImg from '../Assets/mess2.jpeg';

export default function KeyHighlights() {
  const highlights = [
    {
      image: roomImg,
      title: "Live Luxuriously",
      description: "Comfortable and affordable rooms available 24/7.",
      alt: "Luxurious hostel room"
    },
    {
      image: gymImg,
      title: "Train Smart",
      description: "Where goals stop dreaming and start lifting.",
      alt: "Show up. Push limits. Repeat."
    },
    {
      image: foodImg,
      title: "Eat Voraciously",
      description: "Food comes first, then comes everything else.",
      alt: "Hostel dining area with fresh meals"
    }
  ];

  return (
    <section className="py-20 bg-white" data-testid="key-highlights">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <div key={index} className="text-center group" data-testid={`highlight-${index}`}>
              <div className="mb-6 overflow-hidden rounded-xl">
                <img 
                  src={highlight.image}
                  alt={highlight.alt}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-testid={`highlight-image-${index}`}
                />
              </div>
              <h3 className="text-2xl font-bold text-elegance-navy mb-4" data-testid={`highlight-title-${index}`}>
                {highlight.title}
              </h3>
              <p className="text-elegance-gray" data-testid={`highlight-description-${index}`}>
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
