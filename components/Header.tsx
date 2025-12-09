import React, { useState } from 'react';
import { Menu, X, Search, BookOpen } from 'lucide-react';
import { Category } from '../types';

interface HeaderProps {
  activeTab: Category;
  setActiveTab: (tab: Category) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems: Category[] = ['Notícias', 'Estudos', 'Devocional', 'Bíblia', 'Infantil', 'Recursos', 'Pedidos de Oração'];

  return (
    <header className="bg-white border-b-4 border-gold-500 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo area */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setActiveTab('Notícias')}
          >
            <div>
                <h1 className="text-3xl font-serif font-bold tracking-tight text-navy-800">
                  Verdade <span className="text-gold-500">&</span> Vida
                </h1>
                <p className="text-xs text-gray-500 uppercase tracking-widest hidden sm:block">Notícias Cristãs</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`text-sm font-bold uppercase tracking-wide transition-colors duration-200 py-1 ${
                  activeTab === item
                    ? 'text-gold-500'
                    : 'text-navy-800 hover:text-gold-500'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Search Icon (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-navy-800 hover:text-gold-500 transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <button 
                onClick={() => setActiveTab('Pedidos de Oração')}
                className="bg-navy-800 text-white px-4 py-2 rounded text-sm font-bold hover:bg-navy-900 transition-colors"
            >
                Pedir Oração
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-navy-800 hover:text-gold-500 focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveTab(item);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-4 border-b border-gray-50 text-base font-bold uppercase ${
                  activeTab === item
                    ? 'text-gold-500 bg-gray-50'
                    : 'text-navy-800 hover:bg-gray-50 hover:text-gold-500'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;