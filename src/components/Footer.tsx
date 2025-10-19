import React from 'react';
import { Recycle, Heart, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-green-500 p-2 rounded-full">
                <Recycle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">EcoMarket</h3>
                <p className="text-sm text-gray-400">Marketplace de Reciclables</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Plataforma desarrollada por estudiantes de Ingeniería de Sistemas UPN para 
              conectar empresas recicladoras con proveedores de materiales reciclables, 
              promoviendo la economía circular.
            </p>
            <div className="flex items-center text-gray-400 text-sm">
              <Heart className="h-4 w-4 mr-1 text-red-500" />
              <span>Hecho con pasión por el medio ambiente</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-green-400 transition-colors">Inicio</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Productos</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-green-400" />
                <span className="text-sm">ecomarket@upn.edu.pe</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-green-400" />
                <span className="text-sm">+51 123 456 789</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-green-400" />
                <span className="text-sm">UPN Lima, Perú</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 EcoMarket - Proyecto Académico UPN. Todos los derechos reservados.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Ingeniería de Sistemas - Universidad Privada del Norte
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}