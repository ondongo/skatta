const TestimonialSection = () => {
  const testimonials = [
    {
      text: "Lorem ipsum faux texte",
      author: "Josh Machiz, Chief Digital Officer"
    },
    {
      text: "Lorem ipsum faux texte",
      author: "Josh Machiz, Chief Digital Officer"
    },
    {
      text: "Lorem ipsum faux texte",
      author: "Josh Machiz, Chief Digital Officer"
    }
  ];

  return (
    <section className="py-8 md:py-16 px-4 md:px-40">
      <h2 className="text-2xl md:text-4xl font-bold text-text-primary mb-8 md:mb-12 text-center">
        Gros Titre gros titre gros titre
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {testimonials.map((testimonial, index) => (
          <div 
            key={index}
            className="bg-primary p-6 md:p-8 rounded-lg hover:shadow-xl transition-all duration-300 ease-in-out"
          >
            <p className="text-white text-base md:text-lg mb-3 md:mb-4 leading-relaxed">
              {testimonial.text}
            </p>
            <p className="text-white/80 text-xs md:text-sm">
              {testimonial.author}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;

