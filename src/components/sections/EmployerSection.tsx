import Image from 'next/image';

const EmployerSection = () => {
  return (
    <section className="relative min-h-[400px] md:min-h-[500px] flex items-center">
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/Picture1.png" 
          alt="Femme avec ordinateur" 
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70"></div>
      </div>
      <div className="relative z-10 px-4 md:px-40 py-8 md:py-16 w-full flex flex-col items-start justify-between">
        <div className="max-w-2xl w-full">
          <p className="text-white text-base md:text-lg mb-3 md:mb-4 font-medium">Pour les employeurs</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight">
            Gros titre titre
          </h2>
          <p className="text-white text-base md:text-lg leading-relaxed mb-6 md:mb-8">
            Lorem pisim dolor sit amet dolor sit amet
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 mt-6 md:mt-8 w-full md:w-auto">
          <div className="bg-primary p-4 md:p-6 rounded-lg w-full md:max-w-xs border-t-2 border-tertiary md:min-w-80">
            <p className="text-tertiary font-semibold mb-2 text-base md:text-lg">Text lorem ipsum</p>
            <p className="text-white text-sm">text text text text</p>
          </div>
          <div className="bg-primary p-4 md:p-6 rounded-lg w-full md:max-w-xs border-t-2 border-tertiary md:min-w-80">
            <p className="text-tertiary font-semibold mb-2 text-base md:text-lg">Text lorem ipsum</p>
            <p className="text-white text-sm">text text text</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmployerSection;

