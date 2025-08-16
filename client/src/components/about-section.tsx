export default function AboutSection() {
  const stats = [
    {
      number: "500+",
      label: "Happy Students"
    },
    {
      number: "24/7",
      label: "Security Available"
    },
    {
      number: "11",
      label: "Premium Services"
    },
    {
      number: "5★",
      label: "Student Rating"
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-100" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-elegance-navy mb-6" data-testid="about-title">
              About Elegance Hostel
            </h2>
            <div className="space-y-4 text-elegance-gray">
              <p className="text-lg" data-testid="about-description-1">
                Located near Manipal University Jaipur, Elegance Hostel provides premium student accommodation with state-of-the-art facilities and a comfortable living environment.
              </p>
              <p data-testid="about-description-2">
                Our elegantly styled and furnished rooms feature large worktables, wardrobes, and modern attached bathrooms. We pride ourselves on offering a home away from home for students pursuing their academic dreams.
              </p>
              <p data-testid="about-description-3">
                With 24/7 security, CCTV surveillance, and dedicated staff, we ensure a safe and supportive environment for all our residents. Our facilities include a fitness center, gaming area, garden space, and much more.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center" data-testid={`stat-${index}`}>
                  <div className="text-3xl font-bold text-elegance-navy" data-testid={`stat-number-${index}`}>
                    {stat.number}
                  </div>
                  <div className="text-elegance-gray" data-testid={`stat-label-${index}`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:pl-8">
            <img 
              src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="Elegance Hostel building exterior"
              className="rounded-2xl shadow-2xl"
              data-testid="about-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
