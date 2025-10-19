import React from 'react';
import { MapPin, User, Package, DollarSign } from 'lucide-react';
import type { Product } from './Dashboard';

interface ProductCardProps {
  product: Product;
  userType?: 'buyer' | 'seller';
}

export function ProductCard({ product, userType }: ProductCardProps) {
  const handleContact = () => {
    // Simulación de contacto
    alert(`¡Contactando con ${product.seller} por el producto "${product.name}"!`);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-bold text-lg text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>

        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-green-600">
              <DollarSign className="h-4 w-4 mr-1" />
              <span className="font-bold text-lg">S/ {product.price.toLocaleString()}</span>
            </div>
            <div className="flex items-center text-gray-500 text-sm">
              <Package className="h-4 w-4 mr-1" />
              <span>{product.quantity}</span>
            </div>
          </div>

          <div className="flex items-center text-gray-500 text-sm">
            <User className="h-4 w-4 mr-1" />
            <span>{product.seller}</span>
          </div>

          <div className="flex items-center text-gray-500 text-sm">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{product.location}</span>
          </div>
        </div>

        {userType === 'buyer' && (
          <button
            onClick={handleContact}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Contactar Proveedor
          </button>
        )}

        {userType === 'seller' && (
          <div className="flex space-x-2">
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
              Editar
            </button>
            <button className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
              Ver Stats
            </button>
          </div>
        )}
      </div>
    </div>
  );
}