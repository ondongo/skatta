import { FaFacebook, FaLinkedin, FaInstagram, FaXTwitter, FaYoutube } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-8 md:py-12 px-4 md:px-40">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-6 md:mb-8">
        <div>
          <h3 className="font-semibold text-base md:text-lg mb-3 md:mb-4">Pour les employeurs</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300 text-sm md:text-base">Link</a></li>
            <li><a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300 text-sm md:text-base">Link</a></li>
            <li><a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300 text-sm md:text-base">Link</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-base md:text-lg mb-3 md:mb-4">Pour les professionnels</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300 text-sm md:text-base">Link</a></li>
            <li><a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300 text-sm md:text-base">Link</a></li>
            <li><a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300 text-sm md:text-base">Link</a></li>
            <li><a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300 text-sm md:text-base">Link</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-base md:text-lg mb-3 md:mb-4">L&apos;entreprise</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300 text-sm md:text-base">A propos de nous</a></li>
            <li><a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300 text-sm md:text-base">Contactez-nous</a></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center pt-6 md:pt-8 border-t border-white/20 gap-4 md:gap-0">
        <p className="text-white/80 text-sm md:text-base">© 2024 Skatta</p>
        <div className="flex flex-row gap-4">
          <a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300">
            <FaFacebook size={20} className="md:w-6 md:h-6" />
          </a>
          <a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300">
            <FaLinkedin size={20} className="md:w-6 md:h-6" />
          </a>
          <a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300">
            <FaInstagram size={20} className="md:w-6 md:h-6" />
          </a>
          <a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300">
            <FaXTwitter size={20} className="md:w-6 md:h-6" />
          </a>
          <a href="#" className="text-white/80 hover:text-tertiary transition-colors duration-300">
            <FaYoutube size={20} className="md:w-6 md:h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

