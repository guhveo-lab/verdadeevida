import React from 'react';
import { Category } from '../types';

interface HeroProps {
  onReadDevotional: () => void;
  onReadArticle: () => void;
}

const Hero: React.FC<HeroProps> = ({ onReadDevotional, onReadArticle }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
      {/* Main Feature */}
      <div 
        onClick={onReadArticle}
        className="lg:col-span-2 relative h-[400px] rounded-lg overflow-hidden group cursor-pointer shadow-md"
      >
        <img 
          src="https://picsum.photos/1200/800?grayscale" 
          alt="Featured" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/40 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 p-8">
          <span className="inline-block px-3 py-1 bg-gold-500 text-white text-xs font-bold rounded mb-3 uppercase tracking-wider">
              Igreja no Mundo
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2 leading-tight">
            Avanço missionário alcança aldeias isoladas na África com tradução da Bíblia
          </h2>
          <p className="text-gray-300 text-sm md:text-base font-medium hover:text-white transition-colors">
            Ler matéria completa &rarr;
          </p>
        </div>
      </div>

      {/* Verse of the Day */}
      <div className="bg-navy-800 text-white p-8 rounded-lg border border-gold-500/30 flex flex-col justify-center text-center shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
             <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10z"/></svg>
        </div>
        <h3 className="text-gold-500 font-serif text-xl font-bold mb-6 relative z-10">Versículo do Dia</h3>
        <p className="text-xl md:text-2xl font-serif italic leading-relaxed mb-6 relative z-10">
          "Lâmpada para os meus pés é tua palavra, e luz para o meu caminho."
        </p>
        <p className="font-bold text-gold-500 mb-8 relative z-10">Salmos 119:105</p>
        
        <button 
            onClick={onReadDevotional}
            className="bg-transparent border border-white/30 hover:bg-white hover:text-navy-900 text-white text-sm font-bold py-2 px-4 rounded transition-all duration-300 relative z-10 w-fit mx-auto"
        >
            Ler Devocional Completo
        </button>
      </div>
    </div>
  );
};

export default Hero;