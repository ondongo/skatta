import Image from 'next/image';

const GreenBannerSection = () => {
  return (
    <section className="py-8 md:py-16 px-4 md:px-40 flex flex-col-reverse md:flex-row items-center overflow-hidden">
      <div className="bg-secondary p-6 md:p-12 rounded-b-lg md:rounded-b-none md:rounded-tl-lg rounded-t-none md:rounded-bl-lg flex flex-col gap-4 md:gap-6 w-full md:w-[60%] md:h-[480px]">
        <p className="text-white text-base md:text-lg font-medium">Lorem ipsum</p>
        <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
          Lorem ipsum faux texte faux text
        </h2>
        <p className="text-white text-base md:text-lg leading-relaxed">
          Loremp ipsum lorema loremp ipsum de texte texte Loremp ipsum faux texte dolor sit amet
        </p>
        <button className="bg-tertiary text-white rounded-full h-10 md:h-12 px-6 md:px-8 w-fit mt-2 md:mt-4 hover:bg-[#c57a1f] hover:shadow-lg transition-all duration-300 ease-in-out font-medium text-sm md:text-base">
          En savoir plus
        </button>
      </div>
      <div className="relative w-full md:w-[40%] rounded-t-lg md:rounded-t-none md:rounded-tr-lg md:rounded-br-lg h-[300px] md:h-[480px] overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" 
          alt="Homme avec tablette" 
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
};

export default GreenBannerSection;

