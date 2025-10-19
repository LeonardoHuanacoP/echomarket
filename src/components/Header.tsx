import React from 'react';
import { Recycle, User, LogOut, Info } from 'lucide-react';
import type { User as UserType } from '../App';

interface HeaderProps {
  user: UserType | null;
  onLogout: () => void;
  onNavigate: (page: 'login' | 'dashboard' | 'about') => void;
}

export function Header({ user, onLogout, onNavigate }: HeaderProps) {
  return (
    <header className="bg-white shadow-lg border-b-4 border-green-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div 
            className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => onNavigate(user ? 'dashboard' : 'login')}
          >
            <div className="bg-green-500 p-2 rounded-full">
              <Recycle className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">EcoMarket</h1>
              <p className="text-sm text-green-600">Marketplace de Reciclables</p>
            </div>
          </div>

          <nav className="flex items-center space-x-6">
            <button
              onClick={() => onNavigate('about')}
              className="flex items-center space-x-1 text-gray-700 hover:text-green-600 transition-colors"
            >
              <Info className="h-4 w-4" />
              <span>Sobre Nosotros</span>
            </button>

            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 bg-green-50 px-3 py-2 rounded-lg">
                  <User className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-gray-700">{user.name}</span>
                  <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                    {user.type === 'buyer' ? 'Comprador' : 'Vendedor'}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Salir</span>
                </button>
              </div>
            ) : null}
          </nav>
        </div>
      </div>
    </header>
  );
}