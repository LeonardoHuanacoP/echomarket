import React from 'react';
import { Users, Award, Target, Mail, Github, Linkedin } from 'lucide-react';

export function AboutUs() {
  const teamMembers = [
    {
      name: 'Jorge Cotrina',
      role: 'Team Leader & Backend Developer',
      description: 'Encargado de organizar al grupo, repartir tareas y también de programar la parte interna del sistema.',
      avatar: 'https://codequotient.com/blog/wp-content/uploads/2023/02/Is-a-Front-End-Developer-Course-Enough-for-Web-Development.jpg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Smith Dominguez',
      role: 'Full Stack Developer',
      description: 'Encargado de trabajar tanto en frontend como en backend, conectando la parte visual con la lógica interna del sistema.',
      avatar: 'https://codequotient.com/blog/wp-content/uploads/2023/02/Is-a-Front-End-Developer-Course-Enough-for-Web-Development.jpg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Americo Coronel',
      role: 'Frontend Developer',
      description: 'Encargado de diseñar y construir las interfaces del sistema web .',
      avatar: 'https://codequotient.com/blog/wp-content/uploads/2023/02/Is-a-Front-End-Developer-Course-Enough-for-Web-Development.jpg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Anthony Huaman',
      role: 'Technical Writer',
      description: 'Encargado de elaborar la documentación del proyecto.',
      avatar: 'https://codequotient.com/blog/wp-content/uploads/2023/02/Is-a-Front-End-Developer-Course-Enough-for-Web-Development.jpg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Leonardo Huanaco',
      role: 'Systems Analyst',
      description: 'Encargado de analizar los requisitos del proyecto.',
      avatar: 'https://codequotient.com/blog/wp-content/uploads/2023/02/Is-a-Front-End-Developer-Course-Enough-for-Web-Development.jpg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Sobre Nosotros</h1>
        <div className="w-24 h-1 bg-green-500 mx-auto mb-6"></div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Somos un grupo de estudiantes de Ingeniería de Sistemas de la Universidad Privada del Norte (UPN), 
          comprometidos con la innovación tecnológica y la sostenibilidad ambiental.
        </p>
      </div>

      {/* University Section */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-12 border border-gray-100">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full">
            <Award className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-4">
          Universidad Privada del Norte
        </h2>
        <p className="text-gray-600 text-center max-w-4xl mx-auto">
          Como estudiantes de la carrera de Ingeniería de Sistemas en UPN, aplicamos los conocimientos 
          adquiridos en programación, bases de datos, y desarrollo web para crear soluciones tecnológicas 
          que generen un impacto positivo en la sociedad y el medio ambiente.
        </p>
      </div>

      {/* Mission and Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div className="bg-green-50 rounded-xl p-8 border border-green-100">
          <div className="flex items-center mb-4">
            <Target className="h-6 w-6 text-green-600 mr-2" />
            <h3 className="text-xl font-bold text-gray-900">Nuestra Misión</h3>
          </div>
          <p className="text-gray-600">
            Desarrollar una plataforma tecnológica que facilite el comercio de materiales reciclables, 
            conectando a empresas recicladoras con proveedores de residuos, promoviendo la economía 
            circular y contribuyendo a un futuro más sostenible.
          </p>
        </div>

        <div className="bg-blue-50 rounded-xl p-8 border border-blue-100">
          <div className="flex items-center mb-4">
            <Users className="h-6 w-6 text-blue-600 mr-2" />
            <h3 className="text-xl font-bold text-gray-900">Nuestra Visión</h3>
          </div>
          <p className="text-gray-600">
            Ser reconocidos como el marketplace líder en Perú para la comercialización de materiales 
            reciclables, impulsando la transformación digital del sector del reciclaje y contribuyendo 
            significativamente a la reducción de residuos.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestro Equipo</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Estudiantes apasionados por la tecnología y comprometidos con crear soluciones innovadoras 
            para los desafíos ambientales actuales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <img
                src={member.avatar}
                alt={member.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h4 className="font-bold text-lg text-gray-900 mb-1">{member.name}</h4>
                <p className="text-green-600 font-medium text-sm mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm mb-4">{member.description}</p>
                <div className="flex space-x-3">
                  <button className="text-gray-400 hover:text-blue-500 transition-colors">
                    <Linkedin className="h-4 w-4" />
                  </button>
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <Github className="h-4 w-4" />
                  </button>
                  <button className="text-gray-400 hover:text-green-500 transition-colors">
                    <Mail className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <div className="bg-gray-50 rounded-xl p-8 mb-12 border border-gray-100">
        <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">Tecnologías Utilizadas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['React', 'TypeScript', 'Tailwind CSS', 'Vite'].map((tech) => (
            <div key={tech} className="bg-white rounded-lg p-4 text-center border border-gray-200">
              <p className="font-medium text-gray-800">{tech}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="text-center bg-green-600 rounded-xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">¿Interesado en nuestro proyecto?</h3>
        <p className="mb-6 opacity-90">
          Contáctanos para más información sobre EcoMarket y nuestras iniciativas de sostenibilidad.
        </p>
        <div className="flex justify-center space-x-4">
          <button className="bg-white text-green-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Contactar Equipo
          </button>
          <button className="border-2 border-white text-white px-6 py-2 rounded-lg font-medium hover:bg-white hover:text-green-600 transition-colors">
            Ver Proyecto en GitHub
          </button>
        </div>
      </div>
    </div>
  );
}