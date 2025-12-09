import React, { useState, useEffect } from 'react';
import { generateDailyDevotional } from '../services/geminiService';
import { Devotional } from '../types';
import { BookOpen, RefreshCw, Sun, ChevronLeft, ChevronRight, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

const DevotionalSection: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [devotionalCache, setDevotionalCache] = useState<Record<string, Devotional>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Helper to format date key for cache (YYYY-MM-DD)
  const getDateKey = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  // Helper to format date for display (e.g., 15 de Outubro de 2023)
  const formatDisplayDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const loadDevotionalForDate = async (date: Date) => {
    const key = getDateKey(date);
    
    // Check cache first
    if (devotionalCache[key]) {
      return;
    }

    setLoading(true);
    try {
      const dateStr = formatDisplayDate(date);
      const data = await generateDailyDevotional(dateStr);
      
      setDevotionalCache(prev => ({
        ...prev,
        [key]: data
      }));
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDevotionalForDate(currentDate);
    // Reset expansion state when date changes
    setIsExpanded(false);
  }, [currentDate]);

  const changeDate = (days: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + days);
    setCurrentDate(newDate);
  };

  const currentDevotional = devotionalCache[getDateKey(currentDate)];

  return (
    <div className="max-w-4xl mx-auto my-12 px-4">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 relative">
        
        {/* Navigation Header */}
        <div className="bg-navy-900 p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <img src="https://picsum.photos/800/200?blur" className="object-cover w-full h-full" alt="background"/>
            </div>
            
            <div className="relative z-10 flex flex-col items-center">
                <Sun className="h-10 w-10 text-gold-500 mb-2" />
                <h2 className="text-3xl font-serif font-bold text-white">Pão Diário</h2>
                
                {/* Carousel Controls */}
                <div className="flex items-center justify-center space-x-6 mt-6 w-full max-w-md">
                    <button 
                        onClick={() => changeDate(-1)}
                        className="p-2 rounded-full bg-navy-800 text-white hover:bg-gold-500 hover:text-navy-900 transition-colors border border-gray-700 hover:border-gold-500"
                        title="Dia Anterior"
                    >
                        <ChevronLeft className="h-6 w-6" />
                    </button>
                    
                    <div className="flex items-center space-x-2 text-blue-100 bg-navy-800/50 px-4 py-2 rounded-full border border-navy-700">
                        <Calendar className="h-4 w-4 text-gold-500" />
                        <span className="text-sm md:text-base font-bold uppercase tracking-wider">
                            {formatDisplayDate(currentDate)}
                        </span>
                    </div>

                    <button 
                        onClick={() => changeDate(1)}
                        className="p-2 rounded-full bg-navy-800 text-white hover:bg-gold-500 hover:text-navy-900 transition-colors border border-gray-700 hover:border-gold-500"
                        title="Próximo Dia"
                    >
                        <ChevronRight className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </div>

        {/* Content Area */}
        <div className="p-8 md:p-12 min-h-[400px] flex flex-col justify-center">
          {loading ? (
            <div className="text-center py-8 animate-pulse">
              <RefreshCw className="h-12 w-12 text-gold-500 animate-spin mx-auto mb-4" />
              <p className="text-navy-800 font-bold text-lg">Buscando inspiração...</p>
              <p className="text-gray-500 text-sm">Gerando devocional para esta data.</p>
            </div>
          ) : currentDevotional ? (
            <div className="animate-fade-in-up">
              <h3 className="text-3xl font-serif font-bold text-navy-900 mb-4 text-center leading-tight">{currentDevotional.title}</h3>
              
              <div className="bg-navy-50 border-l-4 border-gold-500 p-6 my-8 rounded-r-lg relative">
                <p className="text-xl font-serif italic text-navy-800 text-center relative z-10">"{currentDevotional.verse}"</p>
                <div className="absolute top-2 left-2 text-6xl text-gold-500 opacity-20 font-serif">"</div>
              </div>

              {/* Expandable Content Area */}
              <div className="relative">
                <div 
                    className={`prose prose-lg text-gray-700 mx-auto leading-relaxed text-justify transition-all duration-500 overflow-hidden ${
                        isExpanded ? 'max-h-[2000px]' : 'max-h-[160px]'
                    }`}
                >
                    {currentDevotional.content.split('\n').map((paragraph, idx) => (
                        <p key={idx} className="mb-4">{paragraph}</p>
                    ))}
                </div>
                
                {/* Gradient Overlay when collapsed */}
                {!isExpanded && (
                    <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
                )}
              </div>

              {/* Toggle Button */}
              <div className="mt-8 text-center">
                  <button 
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="inline-flex items-center space-x-2 text-navy-800 font-bold uppercase tracking-wide text-sm border-b-2 border-gold-500 pb-1 hover:text-gold-500 transition-colors"
                  >
                    {isExpanded ? (
                        <>
                            <span>Recolher Leitura</span>
                            <ChevronUp className="h-4 w-4" />
                        </>
                    ) : (
                        <>
                            <span>Ler devocional completo</span>
                            <ChevronDown className="h-4 w-4 animate-bounce" />
                        </>
                    )}
                  </button>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-400 italic">
                    Conteúdo gerado por Inteligência Artificial para fins de edificação. Confirme sempre com as Escrituras.
                </p>
              </div>
            </div>
          ) : (
             <div className="text-center text-red-500">
                <p>Não foi possível carregar o devocional. Tente novamente.</p>
                <button onClick={() => loadDevotionalForDate(currentDate)} className="mt-4 text-navy-800 underline">Tentar novamente</button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DevotionalSection;