import React from 'react';
import { Globe, Users, Heart, MapPin, ArrowRight, DollarSign, CheckCircle2 } from 'lucide-react';

interface Project {
  id: number;
  country: string;
  title: string;
  description: string;
  image: string;
  goal: number;
  raised: number;
  supporters: number;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    country: "Angola",
    title: "Água da Vida: Poços Artesianos",
    description: "Levando água potável e a Água Viva para aldeias isoladas no deserto do Namibe. Cada poço atende cerca de 300 famílias.",
    image: "https://images.unsplash.com/photo-1541913299-273eb203d42e?q=80&w=2001&auto=format&fit=crop",
    goal: 50000,
    raised: 32500,
    supporters: 142
  },
  {
    id: 2,
    country: "Brasil (Amazônia)",
    title: "Barco Missionário 'Esperança'",
    description: "Atendimento odontológico e discipulado para comunidades ribeirinhas que só são acessíveis por via fluvial.",
    image: "https://images.unsplash.com/photo-1596395811340-08d447e17a49?q=80&w=2070&auto=format&fit=crop",
    goal: 120000,
    raised: 85000,
    supporters: 310
  },
  {
    id: 3,
    country: "Índia",
    title: "Orfanato Lar de Paz",
    description: "Acolhimento, nutrição e escola cristã para 50 crianças órfãs em região de perseguição religiosa.",
    image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=1931&auto=format&fit=crop",
    goal: 15000,
    raised: 4500,
    supporters: 45
  }
];

const MissionsPage: React.FC = () => {
  return (
    <div className="animate-fade-in-up">
      {/* Hero Section */}
      <div className="relative bg-navy-900 text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
            alt="World Map" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/50 via-navy-900/80 to-navy-900"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center bg-gold-500/20 text-gold-500 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-6 backdrop-blur-sm border border-gold-500/30">
            <Globe className="h-4 w-4 mr-2" />
            Grande Comissão
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
            Ide por todo o mundo e pregai<br/> o Evangelho a toda criatura
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Conectamos você ao campo missionário. Veja como suas orações e ofertas estão transformando realidades nas regiões mais remotas do planeta.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gold-500 text-navy-900 px-8 py-4 rounded-full font-bold hover:bg-yellow-600 transition-colors shadow-lg shadow-gold-500/20">
              Quero ser um Mantenedor
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-navy-900 transition-colors">
              Conhecer Projetos
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-navy-800 text-white py-12 border-b border-navy-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-navy-700/50">
                <div className="p-4">
                    <div className="text-4xl font-bold text-gold-500 mb-2">12</div>
                    <div className="text-sm text-gray-400 uppercase tracking-widest">Países Alcançados</div>
                </div>
                <div className="p-4">
                    <div className="text-4xl font-bold text-gold-500 mb-2">+5k</div>
                    <div className="text-sm text-gray-400 uppercase tracking-widest">Bíblias Distribuídas</div>
                </div>
                <div className="p-4">
                    <div className="text-4xl font-bold text-gold-500 mb-2">34</div>
                    <div className="text-sm text-gray-400 uppercase tracking-widest">Missionários no Campo</div>
                </div>
                <div className="p-4">
                    <div className="text-4xl font-bold text-gold-500 mb-2">3.2k</div>
                    <div className="text-sm text-gray-400 uppercase tracking-widest">Vidas Impactadas</div>
                </div>
            </div>
        </div>
      </div>

      {/* Featured Projects */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
                <span className="text-gold-500 font-bold tracking-widest uppercase text-xs mb-2 block">Campos Brancos</span>
                <h2 className="text-3xl font-serif font-bold text-navy-800">Projetos em Destaque</h2>
            </div>
            <a href="#" className="hidden md:flex items-center text-navy-800 font-bold hover:text-gold-500 transition-colors mt-4 md:mt-0">
                Ver todos os projetos <ArrowRight className="h-4 w-4 ml-2" />
            </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROJECTS.map((project) => {
                const percent = Math.min(100, Math.round((project.raised / project.goal) * 100));
                
                return (
                    <div key={project.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden group hover:-translate-y-2 transition-all duration-300">
                        <div className="h-56 relative overflow-hidden">
                            <img 
                                src={project.image} 
                                alt={project.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-navy-900 px-3 py-1 rounded-full text-xs font-bold flex items-center shadow-sm">
                                <MapPin className="h-3 w-3 mr-1 text-gold-500" />
                                {project.country}
                            </div>
                        </div>
                        
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-navy-800 mb-3">{project.title}</h3>
                            <p className="text-gray-600 text-sm mb-6 line-clamp-2 h-10">
                                {project.description}
                            </p>

                            {/* Progress Bar */}
                            <div className="mb-4">
                                <div className="flex justify-between text-xs font-bold mb-2 text-gray-500">
                                    <span>Arrecadado: R$ {project.raised.toLocaleString()}</span>
                                    <span>Meta: R$ {project.goal.toLocaleString()}</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                                    <div 
                                        className="bg-gold-500 h-2.5 rounded-full transition-all duration-1000" 
                                        style={{ width: `${percent}%` }}
                                    ></div>
                                </div>
                                <div className="text-right mt-1">
                                    <span className="text-xs font-bold text-navy-800">{percent}% Concluído</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                <div className="flex items-center text-xs text-gray-500">
                                    <Users className="h-4 w-4 mr-1 text-gray-400" />
                                    {project.supporters} Apoiadores
                                </div>
                                <button className="text-navy-800 font-bold text-sm hover:text-gold-500 transition-colors flex items-center">
                                    Doar Agora <Heart className="h-4 w-4 ml-1" />
                                </button>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
        
        <div className="mt-8 text-center md:hidden">
             <a href="#" className="inline-flex items-center text-navy-800 font-bold hover:text-gold-500 transition-colors">
                Ver todos os projetos <ArrowRight className="h-4 w-4 ml-2" />
            </a>
        </div>
      </div>

      {/* How to Help */}
      <div className="bg-navy-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold text-navy-800 mb-12">Como você pode se envolver?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-navy-800">
                        <Heart className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-navy-800 mb-3">Ore</h3>
                    <p className="text-gray-600 text-sm">
                        Receba motivos de oração diários em nosso grupo de intercessores. A oração move a mão de Deus.
                    </p>
                </div>
                
                <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-700">
                        <DollarSign className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-navy-800 mb-3">Contribua</h3>
                    <p className="text-gray-600 text-sm">
                        Com apenas R$ 30,00 mensais você ajuda a manter um missionário no campo integralmente.
                    </p>
                </div>
                
                <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 text-orange-600">
                        <MapPin className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-navy-800 mb-3">Vá</h3>
                    <p className="text-gray-600 text-sm">
                        Inscreva-se para nossas viagens missionárias de curto prazo e viva uma experiência transcultural.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MissionsPage;