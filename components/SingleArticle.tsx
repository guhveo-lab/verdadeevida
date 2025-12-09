import React from 'react';
import { ArrowLeft, Clock, User, Share2, Printer, Instagram, Copy, Image as ImageIcon } from 'lucide-react';
import { Article } from '../types';

interface SingleArticleProps {
  article: Article;
  onBack: () => void;
}

const SingleArticle: React.FC<SingleArticleProps> = ({ article, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in-up">
      <button 
        onClick={onBack}
        className="flex items-center text-navy-800 hover:text-gold-500 font-bold mb-6 transition-colors group"
      >
        <ArrowLeft className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        Voltar
      </button>

      <article className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden mb-12">
        <div className="h-[400px] relative">
            <img 
                src={article.imageUrl} 
                alt={article.title} 
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 text-white">
                <span className="inline-block px-3 py-1 bg-gold-500 text-white text-xs font-bold rounded mb-4 uppercase tracking-wider">
                    {article.category}
                </span>
                <h1 className="text-3xl md:text-4xl font-serif font-bold leading-tight mb-4">
                    {article.title}
                </h1>
            </div>
        </div>

        <div className="p-8 md:p-12">
            <div className="flex flex-wrap items-center justify-between border-b border-gray-100 pb-8 mb-8">
                <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center">
                        <User className="h-4 w-4 mr-2 text-gold-500" />
                        <span className="font-bold text-navy-800">{article.author}</span>
                    </div>
                    <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2 text-gold-500" />
                        <span>{article.date}</span>
                    </div>
                </div>
                
                <div className="flex space-x-3 mt-4 sm:mt-0">
                    <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors" title="Compartilhar">
                        <Share2 className="h-5 w-5" />
                    </button>
                    <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors" title="Imprimir">
                        <Printer className="h-5 w-5" />
                    </button>
                </div>
            </div>

            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed font-sans">
                {article.excerpt && (
                    <p className="lead text-xl text-navy-900 font-serif italic mb-8 border-l-4 border-gold-500 pl-4">
                        {article.excerpt}
                    </p>
                )}
                
                {article.content?.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="mb-6 text-justify">
                        {paragraph}
                    </p>
                ))}
            </div>
            
            {/* Social Media Kit Section */}
            {article.socialKit && (
                <div className="mt-16 bg-navy-50 rounded-xl border-2 border-dashed border-navy-200 p-8">
                    <div className="flex items-center mb-6">
                        <Instagram className="h-6 w-6 text-gold-500 mr-3" />
                        <h3 className="text-2xl font-serif font-bold text-navy-900">Ecossistema de Conteúdo</h3>
                    </div>
                    <p className="text-gray-600 mb-8">Utilize este material pronto para compartilhar esta mensagem em suas redes sociais e células.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* The Card Guide */}
                        <div className="bg-white p-6 rounded-lg shadow-sm">
                            <h4 className="flex items-center text-sm font-bold text-navy-800 uppercase tracking-wide mb-4">
                                <ImageIcon className="h-4 w-4 mr-2" />
                                Sugestão de Arte (Card)
                            </h4>
                            
                            <div className="relative overflow-hidden rounded-lg mb-4 aspect-square flex flex-col items-center justify-center text-center p-8 bg-navy-900 group cursor-pointer shadow-lg">
                                {/* Background Image Layer */}
                                <div className="absolute inset-0 z-0">
                                    <img 
                                        src={article.imageUrl} 
                                        alt="Theme Background" 
                                        className="w-full h-full object-cover opacity-50 blur-[2px] group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-navy-900/60 mix-blend-multiply"></div>
                                </div>
                                
                                {/* Content Layer */}
                                <div className="relative z-10 flex flex-col items-center">
                                    <div className="w-12 h-1 bg-gold-500 mb-6"></div>
                                    <p className="font-serif text-xl md:text-2xl italic leading-relaxed text-white mb-6 drop-shadow-md">
                                        "{article.socialKit.cardText}"
                                    </p>
                                    <p className="text-xs text-gold-500 uppercase tracking-widest font-bold">Verdade & Vida</p>
                                </div>
                            </div>

                            <div className="text-xs text-gray-500">
                                <span className="font-bold">Diretriz Visual:</span> {article.socialKit.visualDescription}
                            </div>
                        </div>

                        {/* Caption Guide */}
                        <div className="bg-white p-6 rounded-lg shadow-sm relative group h-full flex flex-col">
                            <h4 className="flex items-center text-sm font-bold text-navy-800 uppercase tracking-wide mb-4">
                                <Copy className="h-4 w-4 mr-2" />
                                Legenda do Post
                            </h4>
                            <div className="bg-gray-50 p-4 rounded border border-gray-100 flex-grow overflow-y-auto text-sm text-gray-700 whitespace-pre-wrap max-h-96">
                                {article.socialKit.caption}
                                <br/><br/>
                                <span className="text-gold-500 font-bold">
                                    {article.socialKit.hashtags.join(' ')}
                                </span>
                            </div>
                            <button 
                                onClick={() => navigator.clipboard.writeText(`${article.socialKit?.caption}\n\n${article.socialKit?.hashtags.join(' ')}`)}
                                className="absolute top-6 right-6 text-xs bg-navy-100 hover:bg-navy-200 text-navy-800 px-3 py-1 rounded transition-colors font-bold"
                            >
                                Copiar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="mt-12 pt-8 border-t border-gray-100">
                <h4 className="font-bold text-navy-800 mb-4">Tags Relacionadas:</h4>
                <div className="flex flex-wrap gap-2">
                    {['Teologia', 'Natal', 'Cultura', 'Apologética', 'Família'].map(tag => (
                        <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-gold-500 hover:text-white transition-colors cursor-pointer">
                            #{tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
      </article>
    </div>
  );
};

export default SingleArticle;