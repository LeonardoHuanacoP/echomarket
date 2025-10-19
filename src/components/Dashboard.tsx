import React, { useState } from 'react';
import { Search, Filter, Plus, Package, Truck, DollarSign } from 'lucide-react';
import type { User } from '../App';
import { ProductCard } from './ProductCard';
import { AddProductModal } from './AddProductModal';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: string;
  description: string;
  seller: string;
  image: string;
  location: string;
}

interface DashboardProps {
  user: User | null;
}

const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Botellas PET Transparentes',
    category: 'Plástico',
    price: 2500,
    quantity: '1000 kg',
    description: 'Botellas PET transparentes limpias y clasificadas, ideales para reciclaje industrial.',
    seller: 'EcoRecolectores SAC',
    image: 'https://cdn.forbes.com.mx/2016/10/reciclaje-pla%CC%81stico-768x503.jpg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
    location: 'Lima, Perú'
  },
  {
    id: '2',
    name: 'Cartón Industrial',
    category: 'Papel y Cartón',
    price: 1800,
    quantity: '500 kg',
    description: 'Cartón corrugado de alta calidad, sin humedad ni contaminantes.',
    seller: 'ReciclaMax',
    image: 'https://legro.es/wp-content/uploads/2023/04/reciclaje-carton-1.jpg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
    location: 'Arequipa, Perú'
  },
  {
    id: '3',
    name: 'Aluminio Clasificado',
    category: 'Metal',
    price: 8500,
    quantity: '200 kg',
    description: 'Latas de aluminio limpias y compactadas, listas para fundición.',
    seller: 'MetalVerde Corp',
    image: 'https://gtaambiental.com/wp-content/uploads/rebaba-larga-de-acero-1.jpg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
    location: 'Trujillo, Perú'
  },
  {
    id: '4',
    name: 'Vidrio Triturado',
    category: 'Vidrio',
    price: 1200,
    quantity: '800 kg',
    description: 'Vidrio transparente triturado, libre de contaminantes metálicos.',
    seller: 'CristalRecicla',
    image: 'https://i0.wp.com/stopbasura.com/wp-content/uploads/2016/06/393978012_bb3376c74d_o.jpg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
    location: 'Cusco, Perú'
  }
];

export function Dashboard({ user }: DashboardProps) {
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const categories = ['Plástico', 'Papel y Cartón', 'Metal', 'Vidrio', 'Electrónicos'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = (productData: Omit<Product, 'id' | 'seller'>) => {
    const newProduct: Product = {
      ...productData,
      id: Math.random().toString(36).substr(2, 9),
      seller: user?.name || 'Usuario'
    };
    setProducts(prev => [newProduct, ...prev]);
    setShowAddModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <Package className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              <p className="text-gray-600">Productos Disponibles</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Truck className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">15</p>
              <p className="text-gray-600">Proveedores Activos</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">S/ 45,800</p>
              <p className="text-gray-600">Valor Total Inventario</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
              Buscar productos
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                id="search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nombre o descripción..."
                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
          </div>

          <div className="w-full md:w-auto">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Categoría
            </label>
            <div className="relative">
              <Filter className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white"
              >
                <option value="">Todas las categorías</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          {user?.type === 'seller' && (
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors duration-200"
            >
              <Plus className="h-4 w-4" />
              <span>Agregar Producto</span>
            </button>
          )}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} userType={user?.type} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Package className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <p className="text-gray-500 text-lg">No se encontraron productos</p>
          <p className="text-gray-400">Intenta ajustar tus filtros de búsqueda</p>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <AddProductModal
          categories={categories}
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddProduct}
        />
      )}
    </div>
  );
}