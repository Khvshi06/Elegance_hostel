export default function KeyHighlights() {
  const highlights = [
    {
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Live Luxuriously",
      description: "Comfortable and affordable rooms available 24/7.",
      alt: "Luxurious hostel room"
    },
    {
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Meet New People",
      description: "Mingle with tourists, locals and fellow students.",
      alt: "Students meeting and socializing"
    },
    {
      image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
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
