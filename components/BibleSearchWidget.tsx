import React, { useState } from 'react';
import { Search, BookOpen, Loader2, XCircle, ExternalLink } from 'lucide-react';

interface BibleApiResponse {
  reference: string;
  text: string;
  translation_name: string;
  error?: string;
}

const BibleSearchWidget: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [result, setResult] = useState<BibleApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Utilizando a API pública bible-api.com com tradução Almeida (Português)
      // codificando a query para URL (ex: João 3:16 -> Jo%C3%A3o+3:16)
      const query = encodeURIComponent(searchQuery);
      const response = await fetch(`https://bible-api.com/${query}?translation=almeida`);
      
      if (!response.ok) {
        throw new Error('Versículo não encontrado');
      }

      const data = await response.json();

      if (data.error) {
        throw new Error('Referência inválida');
      }

      setResult(data);
    } catch (err) {
      setError('Não conseguimos encontrar essa passagem. Tente "João 3:16".');
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setResult(null);
    setError('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
            <BookOpen className="h-5 w-5 text-gold-500 mr-2" />
            <h3 className="font-serif font-bold text-xl text-navy-800">Bíblia Rápida</h3>
        </div>
        {result && (
            <button onClick={clearSearch} className="text-xs text-gray-400 hover:text-red-500">
                Limpar
            </button>
        )}
      </div>
      
      {!result && (
        <p className="text-gray-600 text-sm mb-4">
            Pesquise um versículo para leitura rápida (ex: Salmos 23).
        </p>
      )}

      <form onSubmit={handleSearch} className="relative mb-4">
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Ex: João 3:16" 
          className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-full text-navy-900 text-sm focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all bg-gray-50"
        />
        <button 
          type="submit"
          disabled={loading}
          className="absolute right-1 top-1 bottom-1 bg-navy-800 hover:bg-gold-500 text-white p-2 rounded-full transition-colors group disabled:opacity-70 disabled:cursor-not-allowed"
          title="Pesquisar"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Search className="h-4 w-4" />
          )}
        </button>
      </form>

      {/* Área de Erro */}
      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg flex items-center animate-fade-in-up mb-4">
            <XCircle className="h-4 w-4 mr-2 flex-shrink-0" />
            {error}
        </div>
      )}
      
      {/* Área de Resultado */}
      {result && (
        <div className="animate-fade-in-up bg-navy-50 rounded-lg p-4 border-l-4 border-gold-500 mb-4">
            <h4 className="font-serif font-bold text-navy-900 mb-2 border-b border-navy-200 pb-2">
                {result.reference}
            </h4>
            <p className="text-gray-700 text-sm italic leading-relaxed">
                "{result.text.trim()}"
            </p>
            <div className="mt-2 text-right">
                <span className="text-[10px] text-gray-400 uppercase tracking-wider">
                    Versão: Almeida
                </span>
            </div>
        </div>
      )}
      
      <a 
        href="https://www.biblegateway.com/versions/Almeida-Revista-e-Atualizada-ARA-Biblia/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-full mt-2 bg-transparent border border-navy-200 text-navy-800 text-sm font-bold py-2 px-4 rounded-full hover:bg-navy-800 hover:text-white hover:border-navy-800 transition-all duration-300 flex items-center justify-center gap-2 group"
      >
        <BookOpen className="h-4 w-4 group-hover:text-gold-500 transition-colors" />
        Ler Bíblia Completa
        <ExternalLink className="h-3 w-3 ml-1 opacity-50" />
      </a>
      
      <div className="mt-3 text-center">
        <span className="text-[10px] text-gray-400 uppercase tracking-wider">Bible API (Free)</span>
      </div>
    </div>
  );
};

export default BibleSearchWidget;