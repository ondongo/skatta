import Image from 'next/image';

const HeroSection = () => {
  return (
    <section className="py-8 md:py-16 px-4 md:px-40 flex flex-col md:flex-row items-center gap-8 md:gap-12 min-h-[400px] md:min-h-[500px]">
      <div className="md:flex-1 flex flex-col gap-4 md:gap-6 w-full md:w-auto">
        <h1 className="text-3xl md:text-5xl font-bold text-primary leading-tight">
          Gros titre titre
        </h1>
        <p className="text-base md:text-lg text-text-primary leading-relaxed">
          Lorem pisim dolor sit amet dolor sit amet
        </p>
        <button className="bg-tertiary text-white rounded-full h-10 md:h-12 px-6 md:px-8 w-fit hover:bg-[#c57a1f] hover:shadow-lg transition-all duration-300 ease-in-out font-medium text-sm md:text-base">
          Commencez
        </button>
      </div>
      <div className="flex-1 relative h-[350px] md:h-[400px] w-full md:w-auto rounded-lg overflow-hidden">
        <Image 
          src="https://plus.unsplash.com/premium_photo-1683140981344-e233598bd4a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzJTIwZGVzJTIwbWVudWlzaWVycyUyMGFmcmljYWluc3xlbnwwfHwwfHx8MA%3D%3D" 
          alt="collaborant" 
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
};

export default HeroSection;

