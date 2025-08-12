
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import TractorCategory from './components/TractorCategory';
import LoginModal from './components/LoginModal';
import { tractorCategories as initialTractorCategories } from './constants';
import { TractorCardProps } from './types';


const App: React.FC = () => {
  const [tractorCategories, setTractorCategories] = useState(initialTractorCategories);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);

  const handleLogin = (password: string): boolean => {
    if (password === '123') {
      setIsLoggedIn(true);
      setLoginModalOpen(false);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleUpdateTractor = (updatedTractor: TractorCardProps) => {
    const newCategories = tractorCategories.map(category => ({
      ...category,
      tractors: category.tractors.map(tractor =>
        tractor.id === updatedTractor.id ? updatedTractor : tractor
      ),
    }));
    setTractorCategories(newCategories);
  };

  return (
    <div className="bg-white text-jd-gray-900 font-sans">
      <Header 
        isLoggedIn={isLoggedIn}
        onLoginClick={() => setLoginModalOpen(true)}
        onLogoutClick={handleLogout}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl lg:text-5xl font-bold text-jd-gray-900 mb-10">
          Tractores Agrícolas
        </h1>
        <div className="space-y-16">
          {tractorCategories.map((category) => (
            <TractorCategory 
              key={category.title} 
              title={category.title} 
              tractors={category.tractors}
              isLoggedIn={isLoggedIn}
              onUpdateTractor={handleUpdateTractor}
            />
          ))}
        </div>
      </main>
      <Footer />
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLogin={handleLogin}
      />
    </div>
  );
};

export default App;
