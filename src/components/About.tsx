import React from 'react';
import { Users, Award, Clock, Heart } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Equipe Especializada',
      description: 'Barbeiros experientes e apaixonados pela arte de cortar cabelo'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Qualidade Premium',
      description: 'Produtos de alta qualidade e técnicas modernas'
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: '15+ Anos de Tradição',
      description: 'Experiência consolidada no mercado'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Atendimento Personalizado',
      description: 'Cada cliente recebe atenção única e cuidado especial'
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Nossa <span className="text-yellow-500">História</span>
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Há mais de 15 anos, a BarberPro vem moldando o estilo masculino com tradição, 
              qualidade e inovação. Nossa paixão pelo ofício e dedicação aos clientes nos 
              tornaram referência na cidade.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Combinamos técnicas tradicionais com as últimas tendências, oferecendo uma 
              experiência única em cada visita. Aqui, cada cliente é tratado como parte da família.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-2 bg-yellow-500 text-white rounded-lg">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop"
                  alt="Interior da barbearia"
                  className="w-full h-64 object-cover rounded-xl"
                />
                <img
                  src="https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
                  alt="Ferramentas profissionais"
                  className="w-full h-48 object-cover rounded-xl"
                />
              </div>
              <div className="space-y-4 mt-8">
                <img
                  src="https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop"
                  alt="Barbeiro trabalhando"
                  className="w-full h-56 object-cover rounded-xl"
                />
                <img
                  src="https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
                  alt="Ambiente acolhedor"
                  className="w-full h-40 object-cover rounded-xl"
                />
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-500 rounded-full opacity-20"></div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-black rounded-full opacity-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;