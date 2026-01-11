import React from 'react';
import { Scissors, Droplets, Star, Sparkles } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Scissors className="h-12 w-12" />,
      title: 'Corte Tradicional',
      description: 'Corte clássico com acabamento impecável',
      price: 'R$ 35',
      duration: '30 min',
      popular: false
    },
    {
      icon: <Sparkles className="h-12 w-12" />,
      title: 'Corte + Barba',
      description: 'Corte moderno + desenho e aparação da barba',
      price: 'R$ 55',
      duration: '45 min',
      popular: true
    },
    {
      icon: <Droplets className="h-12 w-12" />,
      title: 'Tratamento Capilar',
      description: 'Hidratação e tratamento personalizado',
      price: 'R$ 45',
      duration: '40 min',
      popular: false
    },
    {
      icon: <Star className="h-12 w-12" />,
      title: 'Pacote Completo',
      description: 'Corte + Barba + Sobrancelha + Tratamento',
      price: 'R$ 85',
      duration: '90 min',
      popular: false
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Nossos <span className="text-yellow-500">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos uma gama completa de serviços para cuidar do seu visual com excelência
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`relative bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 group ${
                service.popular ? 'ring-2 ring-yellow-500 bg-yellow-50' : ''
              }`}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-500 text-black text-sm font-semibold px-4 py-1 rounded-full">
                    Mais Popular
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-200 ${
                service.popular ? 'bg-yellow-500 text-white' : 'bg-yellow-500 text-white'
              }`}>
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              
              {/* Price and Duration */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-2xl font-bold text-yellow-500">{service.price}</span>
                <span className="text-gray-500">{service.duration}</span>
              </div>

              {/* CTA Button */}
              <button className={`w-full py-3 rounded-lg font-semibold transition-colors duration-200 ${
                service.popular 
                  ? 'bg-yellow-500 text-black hover:bg-yellow-400' 
                  : 'bg-gray-900 text-white hover:bg-gray-800'
              }`}>
                Agendar
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-gray-900 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">Horários de Funcionamento</h3>
            <div className="grid md:grid-cols-2 gap-6 text-gray-300">
              <div>
                <p className="font-semibold text-yellow-500">Segunda a Sexta</p>
                <p>08:00 - 19:00</p>
              </div>
              <div>
                <p className="font-semibold text-yellow-500">Sábados</p>
                <p>08:00 - 17:00</p>
              </div>
            </div>
            <p className="text-yellow-500 mt-4 font-semibold">Domingos: Fechado</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;