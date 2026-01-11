import React from 'react';
import { Scissors, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Scissors className="h-8 w-8 text-yellow-500" />
              <span className="text-2xl font-bold">BarberPro</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Há mais de 15 anos cuidando do seu visual com tradição, qualidade e inovação. 
              A melhor experiência em cortes masculinos.
            </p>
            <button
              onClick={scrollToTop}
              className="bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors duration-200"
            >
              Agendar Horário
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#inicio" className="hover:text-yellow-500 transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-yellow-500 transition-colors">Sobre</a></li>
              <li><a href="#servicos" className="hover:text-yellow-500 transition-colors">Serviços</a></li>
              <li><a href="#galeria" className="hover:text-yellow-500 transition-colors">Galeria</a></li>
              <li><a href="#contato" className="hover:text-yellow-500 transition-colors">Contato</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Corte Tradicional</li>
              <li>Corte + Barba</li>
              <li>Tratamento Capilar</li>
              <li>Pacote Completo</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 BarberPro. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-sm flex items-center">
              Feito com <Heart className="h-4 w-4 text-red-500 mx-1" /> para nossos clientes
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;