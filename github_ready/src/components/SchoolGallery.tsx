import { Button } from "@/components/ui/button";

const SchoolGallery = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  const images = [
    { src: "/lovable-uploads/school-gallery-1.webp", alt: "James presenting mental health education to students in school auditorium" },
    { src: "/lovable-uploads/program-gallery-1.jpg", alt: "James delivering mental health workshop with interactive presentation" },
    { src: "/lovable-uploads/school-gallery-2.webp", alt: "Interactive mental health workshop with students in modern school hall" },
    { src: "/lovable-uploads/school-gallery-3.webp", alt: "James delivering PSHCE mental health session to engaged students" },
    { src: "/lovable-uploads/program-gallery-2.jpg", alt: "Mental health education session in large school assembly hall" },
    { src: "/lovable-uploads/program-gallery-3.jpg", alt: "James presenting to students in modern school auditorium" },
    { src: "/lovable-uploads/school-gallery-6.webp", alt: "James conducting mental health education session in school gymnasium" },
    { src: "/lovable-uploads/program-gallery-4.jpg", alt: "Mental health workshop with engaged student audience" },
    { src: "/lovable-uploads/school-gallery-8.webp", alt: "School mental health education program in progress" },
    { src: "/lovable-uploads/program-gallery-5.jpg", alt: "James conducting mental health presentation in school hall" },
    { src: "/lovable-uploads/school-gallery-9.webp", alt: "Students learning about mental health strategies in classroom setting" },
    { src: "/lovable-uploads/program-gallery-6.jpg", alt: "Mental health education session with students in green chairs" },
    { src: "/lovable-uploads/school-gallery-12.webp", alt: "Professional mental health presentation in modern school facility" },
    { src: "/lovable-uploads/program-gallery-7.jpg", alt: "James delivering presentation in school hall with stage lighting" },
    { src: "/lovable-uploads/program-gallery-8.jpg", alt: "Mental health workshop in classroom with international flags" },
    { src: "/lovable-uploads/school-gallery-14.webp", alt: "Interactive school mental health program session" },
    { src: "/lovable-uploads/school-gallery-15.webp", alt: "Students attending mental health awareness presentation" },
    { src: "/lovable-uploads/program-gallery-9.jpg", alt: "James presenting in modern school hall with wooden ceiling" },
    { src: "/lovable-uploads/school-gallery-17.webp", alt: "Professional mental health workshop for secondary school students" },
    { src: "/lovable-uploads/program-gallery-10.jpg", alt: "Mental health education session in large school assembly" },
    { src: "/lovable-uploads/school-gallery-18.webp", alt: "Mental health education session with visual presentation materials" },
    { src: "/lovable-uploads/school-gallery-19.webp", alt: "James presenting to students about mental health and wellbeing strategies" },
    { src: "/lovable-uploads/school-gallery-21.jpg", alt: "James delivering mental health presentation about stress breaks to large student audience" },
    { src: "/lovable-uploads/school-gallery-22.jpg", alt: "Mental health education session in classroom with international flags and engaged students" }
  ];

  return (
    <section className="bg-blue-50 border-b border-blue-100 pt-[70px] pb-[70px]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 max-w-none mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
            <div className="mb-6 tracking-normal">
              <span className="text-orange-500">32 London Schools</span>
              <span className="text-blue-900">, </span>
              <span className="text-blue-700">84 Programmes</span>
            </div>
            <div className="text-gray-600 text-3xl md:text-4xl lg:text-5xl">Delivered In 2024</div>
          </h2>
        </div>
        
        <div className="grid grid-cols-4 gap-4 mb-12">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-card hover:shadow-premium transition-smooth group"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                loading="lazy"
              />
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Button
            onClick={scrollToContact}
            variant="hero"
            size="lg"
            className="px-8 py-4 text-lg"
          >
            Interested In Joining These Schools? Enquire Here
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SchoolGallery;