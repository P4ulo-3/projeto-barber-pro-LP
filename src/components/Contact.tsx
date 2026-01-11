import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'Endereço',
      details: ['Rua das Flores, 123', 'Centro - São Paulo/SP', 'CEP: 01234-567']
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'Telefone',
      details: ['(11) 99999-9999', '(11) 3333-3333']
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: 'E-mail',
      details: ['contato@barberpro.com.br', 'agendamento@barberpro.com.br']
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Horário',
      details: ['Seg - Sex: 08h às 19h', 'Sábado: 08h às 17h', 'Domingo: Fechado']
    }
  ];

  const socialMedia = [
    { icon: <Instagram className="h-6 w-6" />, name: 'Instagram', href: '#' },
    { icon: <Facebook className="h-6 w-6" />, name: 'Facebook', href: '#' },
    { icon: <Youtube className="h-6 w-6" />, name: 'YouTube', href: '#' }
  ];

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Entre em <span className="text-yellow-500">Contato</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estamos aqui para atender você. Entre em contato conosco ou visite nossa barbearia
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              {contactInfo.map((info, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex p-4 bg-yellow-500 text-white rounded-full mb-4">
                    {info.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{info.title}</h3>
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-gray-600">{detail}</p>
                  ))}
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Siga-nos nas Redes</h3>
              <div className="flex justify-center space-x-6">
                {socialMedia.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="p-3 bg-gray-100 text-gray-700 rounded-full hover:bg-yellow-500 hover:text-white transition-colors duration-200"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-gray-100 rounded-2xl overflow-hidden">
            <div className="h-96 bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center">
              <div className="text-center text-white">
                <MapPin className="h-16 w-16 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Nossa Localização</h3>
                <p className="text-lg">Rua das Flores, 123 - Centro</p>
                <p className="text-lg">São Paulo/SP</p>
                <button className="mt-4 bg-white text-yellow-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Ver no Mapa
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;