import React, { useState } from 'react';
import { Header } from './components/Header';
import { LoginForm } from './components/LoginForm';
import { Dashboard } from './components/Dashboard';
import { AboutUs } from './components/AboutUs';
import { Footer } from './components/Footer';

export type User = {
  id: string;
  name: string;
  email: string;
  type: 'buyer' | 'seller';
};

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<'login' | 'dashboard' | 'about'>('login');

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  if (!user && currentPage === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
        <Header user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
        <LoginForm onLogin={handleLogin} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <Header user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />
      
      <main className="flex-1">
        {currentPage === 'dashboard' && <Dashboard user={user} />}
        {currentPage === 'about' && <AboutUs />}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;