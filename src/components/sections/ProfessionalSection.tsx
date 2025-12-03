import Image from 'next/image';

const ProfessionalSection = () => {
  return (
    <section className="py-8 md:py-16 px-4 md:px-40 flex flex-col md:flex-row items-center overflow-hidden">
      <div className="relative h-[300px] md:flex-1 md:h-[480px] w-full md:w-auto rounded-t-lg md:rounded-tl-lg rounded-b-none md:rounded-bl-lg rounded-tr-none md:rounded-tr-none overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80" 
          alt="Poignée de main" 
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1 bg-primary p-6 md:p-12 rounded-b-lg md:rounded-b-none md:rounded-tr-lg md:rounded-br-lg flex flex-col gap-4 md:gap-6 w-full md:w-auto md:h-[480px]">
        <p className="text-white text-base md:text-lg font-medium">Pour les professionnels</p>
        <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
          Trouvez un marché
        </h2>
        <p className="text-white text-base md:text-lg leading-relaxed">
          lorem ipsum dolor sit amet faux texte lessi
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mt-2 md:mt-4">
          <p className="text-white/90 text-xs md:text-sm">Lorem ipsum dolor sit amet</p>
          <p className="text-white/90 text-xs md:text-sm">Lorem ipsum dolor sit amet</p>
          <p className="text-white/90 text-xs md:text-sm">Lorem ipsum dolor sit amet</p>
          <p className="text-white/90 text-xs md:text-sm">Lorem ipsum dolor sit amet</p>
        </div>
        <button className="bg-tertiary text-white rounded-full h-10 md:h-12 px-6 md:px-8 w-fit mt-2 md:mt-4 hover:bg-[#c57a1f] hover:shadow-lg transition-all duration-300 ease-in-out font-medium text-sm md:text-base">
          Commencez ici
        </button>
      </div>
    </section>
  );
};

export default ProfessionalSection;

