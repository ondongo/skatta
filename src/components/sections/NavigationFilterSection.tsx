"use client"
import { FaChevronDown } from 'react-icons/fa6';

interface NavigationFilterSectionProps {
  onLinkClick?: () => void;
}

const NavigationFilterSection = ({ onLinkClick }: NavigationFilterSectionProps) => {
  const handleClick = () => {
    if (onLinkClick) {
      onLinkClick();
    }
  };

  return (
    <section className="py-4 px-4 md:px-40">
      <nav className="flex flex-col md:flex-row justify-center items-start md:items-center gap-4 md:gap-8">
        <a href="#" onClick={handleClick} className="text-text-primary hover:text-primary transition-colors duration-300 ease-in-out font-medium text-base md:text-base">
          Categorie 1
        </a>
        <a href="#" onClick={handleClick} className="text-text-primary hover:text-primary transition-colors duration-300 ease-in-out font-medium text-base md:text-base">
          Categorie
        </a>
        <a href="#" onClick={handleClick} className="text-text-primary hover:text-primary transition-colors duration-300 ease-in-out font-medium text-base md:text-base">
          Categorie
        </a>
        <a href="#" onClick={handleClick} className="text-text-primary hover:text-primary transition-colors duration-300 ease-in-out font-medium text-base md:text-base">
          Categorie
        </a>
        <a href="#" onClick={handleClick} className="text-text-primary hover:text-primary transition-colors duration-300 ease-in-out font-medium text-base md:text-base">
          Categorie
        </a>
        <a href="#" onClick={handleClick} className="text-text-primary hover:text-primary transition-colors duration-300 ease-in-out font-medium flex items-center gap-1 text-base md:text-base">
          Plus
          <FaChevronDown size={14} />
        </a>
      </nav>
    </section>
  );
};

export default NavigationFilterSection;

