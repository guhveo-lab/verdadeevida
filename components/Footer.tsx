import React from 'react';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import { Category } from '../types';

interface FooterProps {
  onNavigate: (tab: Category) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-navy-800 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-serif font-bold mb-4">Verdade <span className="text-gold-500">&</span> Vida</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Compromisso com a verdade bíblica e a excelência na informação. Levando esperança e fé para o mundo digital.
            </p>
            <div className="flex space-x-4">
                <div className="bg-navy-900 p-2 rounded hover:bg-gold-500 transition-colors cursor-pointer group">
                    <Facebook className="h-4 w-4 text-gray-300 group-hover:text-white" />
                </div>
                <div className="bg-navy-900 p-2 rounded hover:bg-gold-500 transition-colors cursor-pointer group">
                    <Instagram className="h-4 w-4 text-gray-300 group-hover:text-white" />
                </div>
                <div className="bg-navy-900 p-2 rounded hover:bg-gold-500 transition-colors cursor-pointer group">
                    <Twitter className="h-4 w-4 text-gray-300 group-hover:text-white" />
                </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-b border-gray-700 pb-2 inline-block">Links Rápidos</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <button 
                    onClick={() => onNavigate('Sobre')} 
                    className="hover:text-gold-500 transition-colors flex items-center text-left"
                >
                    › Sobre Nós
                </button>
              </li>
              <li><a href="#" className="hover:text-gold-500 transition-colors flex items-center">› Equipe Editorial</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors flex items-center">› Confissão de Fé</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors flex items-center">› Fale Conosco</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-b border-gray-700 pb-2 inline-block">Editorias</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                  <button onClick={() => onNavigate('Notícias')} className="hover:text-gold-500 transition-colors flex items-center">› Mundo Cristão</button>
              </li>
              <li><a href="#" className="hover:text-gold-500 transition-colors flex items-center">› Família</a></li>
              <li>
                  <button onClick={() => onNavigate('Estudos')} className="hover:text-gold-500 transition-colors flex items-center">› Teologia</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-b border-gray-700 pb-2 inline-block">Contato</h4>
            <p className="text-sm text-gray-400 mb-2">contato@verdadeevida.com.br</p>
            <p className="text-sm text-gray-400 mb-4">+55 (11) 9999-9999</p>
            
            <button className="bg-gold-500 hover:bg-yellow-600 text-navy-900 font-bold px-6 py-3 text-sm rounded transition-colors w-full">
                Seja um Parceiro
            </button>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Portal Verdade & Vida. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;