import React from 'react';
import { Target, Eye, Heart, ShieldCheck, Users, BookOpen } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="animate-fade-in-up">
      {/* Hero Section */}
      <div className="relative bg-navy-900 text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop" 
                alt="Office Background" 
                className="w-full h-full object-cover"
            />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-2 block">Quem Somos</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Compromisso com a Verdade,<br/> Paixão pela Vida</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            O Portal Verdade & Vida nasce com o propósito de conectar os fatos do mundo contemporâneo à lente eterna das Escrituras Sagradas.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Intro Text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
                <h2 className="text-3xl font-serif font-bold text-navy-800 mb-6">Nossa História</h2>
                <div className="prose text-gray-600 leading-relaxed text-justify space-y-4">
                    <p>
                        Fundado em 2024, o <strong>Verdade & Vida</strong> surgiu da necessidade de um jornalismo cristão que unisse excelência técnica e fidelidade teológica. Percebemos que, em meio ao ruído das redes sociais, faltava um espaço de curadoria séria, que não apenas informasse, mas formasse o pensamento cristão.
                    </p>
                    <p>
                        Começamos como um pequeno blog de estudos bíblicos e, pela graça de Deus, crescemos para nos tornar um portal de referência, cobrindo desde arqueologia bíblica até os desafios da igreja perseguida ao redor do globo.
                    </p>
                    <p>
                        Nossa equipe é formada por teólogos, jornalistas e criativos dedicados a servir o Corpo de Cristo com conteúdo que edifica, informa e inspira.
                    </p>
                </div>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
                <img 
                    src="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=2070&auto=format&fit=crop" 
                    alt="Equipe reunida" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 right-0 bg-gold-500 text-white px-6 py-4 rounded-tl-xl">
                    <p className="font-bold text-lg">Desde 2024</p>
                </div>
            </div>
        </div>

        {/* Mission / Vision / Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 bg-navy-50 rounded-full flex items-center justify-center mb-6">
                    <Target className="h-6 w-6 text-navy-800" />
                </div>
                <h3 className="text-xl font-serif font-bold text-navy-800 mb-4">Nossa Missão</h3>
                <p className="text-gray-600">
                    Informar com integridade e equipar a Igreja com conteúdo relevante, promovendo uma cosmovisão bíblica em todas as esferas da sociedade.
                </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 bg-navy-50 rounded-full flex items-center justify-center mb-6">
                    <Eye className="h-6 w-6 text-navy-800" />
                </div>
                <h3 className="text-xl font-serif font-bold text-navy-800 mb-4">Nossa Visão</h3>
                <p className="text-gray-600">
                    Ser a principal referência de jornalismo e conteúdo cristão na língua portuguesa, reconhecidos pela excelência e compromisso com a verdade.
                </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 bg-navy-50 rounded-full flex items-center justify-center mb-6">
                    <Heart className="h-6 w-6 text-navy-800" />
                </div>
                <h3 className="text-xl font-serif font-bold text-navy-800 mb-4">Nossos Valores</h3>
                <ul className="text-gray-600 space-y-2">
                    <li className="flex items-center"><ShieldCheck className="h-4 w-4 text-gold-500 mr-2"/> Biblicidade</li>
                    <li className="flex items-center"><ShieldCheck className="h-4 w-4 text-gold-500 mr-2"/> Integridade</li>
                    <li className="flex items-center"><ShieldCheck className="h-4 w-4 text-gold-500 mr-2"/> Excelência</li>
                </ul>
            </div>
        </div>

        {/* Editorial Statement */}
        <div className="bg-navy-50 rounded-2xl p-8 md:p-12 text-center border border-navy-100">
            <BookOpen className="h-10 w-10 text-gold-500 mx-auto mb-6" />
            <h2 className="text-3xl font-serif font-bold text-navy-800 mb-6">Confissão de Fé Editorial</h2>
            <p className="text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
                Cremos na inerrância das Escrituras, na Trindade Santa e na salvação unicamente pela graça mediante a fé em Jesus Cristo. Todo nosso conteúdo editorial é submetido a este crivo, garantindo que não apenas noticiamos os fatos, mas os interpretamos à luz da soberania de Deus.
            </p>
            <div className="flex justify-center gap-4">
                 <button className="bg-navy-800 text-white px-6 py-3 rounded font-bold hover:bg-navy-900 transition-colors">
                    Conheça nossa Equipe
                 </button>
                 <button className="border border-navy-800 text-navy-800 px-6 py-3 rounded font-bold hover:bg-navy-100 transition-colors">
                    Fale Conosco
                 </button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;