import React from 'react';
import { Article } from '../types';
import { Clock, User } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
  onClick?: () => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, featured = false, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full border border-gray-100 ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="h-48 overflow-hidden relative">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-0 left-0 bg-gold-500 text-white text-xs font-bold px-3 py-1 uppercase tracking-wide">
            {article.category}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-xl font-serif font-bold text-navy-800 mb-3 group-hover:text-gold-500 transition-colors leading-tight">
            {article.title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
            {article.excerpt}
        </p>
        
        <div className="flex items-center text-xs text-gray-400 mt-auto pt-4 border-t border-gray-50">
          <div className="flex items-center mr-4">
            <User className="h-3 w-3 mr-1" />
            {article.author}
          </div>
          <div className="flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            {article.date}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;