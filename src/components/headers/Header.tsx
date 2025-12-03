'use client';

import Image from 'next/image';
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import NavigationFilterSection from '@/components/sections/NavigationFilterSection';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <div className="bg-white h-16 px-4 md:px-40 flex flex-row w-full items-center shadow-header justify-between relative z-50">
        <div className='relative w-[120px] md:w-[190px] h-[30px] md:h-[40px] overflow-hidden'>
          <Image src="/images/SkattaLogo.svg" alt="logo" fill className="object-contain"/>
        </div>
   
        {/* Desktop buttons */}
        <div className='hidden md:flex flex-row gap-4 items-center'>
          <button className='bg-transparent text-primary hover:text-tertiary transition-colors duration-300 ease-in-out font-medium'>Se connecter</button>
          <button className='bg-tertiary text-white rounded-full h-10 px-6 hover:bg-[#c57a1f] hover:shadow-lg transition-all duration-300 ease-in-out font-medium'>S&apos;inscrire</button>
        </div>

        {/* Mobile hamburger button */}
        <button 
          onClick={toggleMenu}
          className='md:hidden text-primary text-2xl p-2'
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-white z-40 pt-16 overflow-y-auto">
          <div className="flex flex-col overflow-hidden">
            <div className="px-4 py-6 border-b border-gray-200">
              <button 
                onClick={() => setIsMenuOpen(false)}
                className='w-full bg-transparent text-primary hover:text-tertiary transition-colors duration-300 ease-in-out font-medium text-left py-2 mb-4'
              >
                Se connecter
              </button>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className='w-full bg-tertiary text-white rounded-full h-10 px-6 hover:bg-[#c57a1f] hover:shadow-lg transition-all duration-300 ease-in-out font-medium'
              >
                S&apos;inscrire
              </button>
            </div>
            <div className="px-4 py-6">
              <NavigationFilterSection onLinkClick={() => setIsMenuOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;