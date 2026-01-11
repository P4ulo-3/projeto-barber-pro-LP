import React, { useState } from 'react';
import { Menu, X, Scissors } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed w-full top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Scissors className="h-8 w-8 text-yellow-500" />
            <span className="text-2xl font-bold text-white">BarberPro</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('inicio')}
              className="text-gray-300 hover:text-yellow-500 transition-colors duration-200"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('sobre')}
              className="text-gray-300 hover:text-yellow-500 transition-colors duration-200"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('servicos')}
              className="text-gray-300 hover:text-yellow-500 transition-colors duration-200"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('galeria')}
              className="text-gray-300 hover:text-yellow-500 transition-colors duration-200"
            >
              Galeria
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className="text-gray-300 hover:text-yellow-500 transition-colors duration-200"
            >
              Contato
            </button>
          </nav>

          {/* CTA Button */}
          <button 
            onClick={() => scrollToSection('agendamento')}
            className="hidden md:block bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors duration-200"
          >
            Agendar Horário
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-800">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => scrollToSection('inicio')}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-yellow-500"
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('sobre')}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-yellow-500"
              >
                Sobre
              </button>
              <button 
                onClick={() => scrollToSection('servicos')}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-yellow-500"
              >
                Serviços
              </button>
              <button 
                onClick={() => scrollToSection('galeria')}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-yellow-500"
              >
                Galeria
              </button>
              <button 
                onClick={() => scrollToSection('contato')}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-yellow-500"
              >
                Contato
              </button>
              <button 
                onClick={() => scrollToSection('agendamento')}
                className="block w-full text-left px-3 py-2 bg-yellow-500 text-black rounded-lg font-semibold mt-4"
              >
                Agendar Horário
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;