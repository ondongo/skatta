import Image from 'next/image';

const TaglineSection = () => {
  return (
    <section className="bg-white py-8 md:py-16 px-4 md:px-40 flex flex-col md:flex-row items-center gap-8 md:gap-12 min-h-[300px] md:min-h-[400px]">
      <div className="flex-1 relative h-[250px] md:h-[350px] w-full md:w-auto">
        <Image 
          src="/images/illustration1.svg" 
          alt="Illustration business" 
          fill
          className="object-contain"
        />
      </div>
      <div className="flex-1 flex flex-col gap-3 md:gap-4 w-full md:w-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-primary leading-tight">
          Phrase accroche
        </h2>
        <p className="text-base md:text-lg text-text-primary leading-relaxed">
          petite description texte
        </p>
      </div>
    </section>
  );
};

export default TaglineSection;

