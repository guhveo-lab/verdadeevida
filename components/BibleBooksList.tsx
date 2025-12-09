import React, { useState, useEffect, useRef } from 'react';
import { Book, ChevronLeft, ChevronRight, ArrowLeft, Loader2, BookOpen } from 'lucide-react';

// Estrutura de dados com a quantidade de capítulos por livro
const BIBLE_STRUCTURE: Record<string, number> = {
  // Antigo Testamento
  'Gênesis': 50, 'Êxodo': 40, 'Levítico': 27, 'Números': 36, 'Deuteronômio': 34,
  'Josué': 24, 'Juízes': 21, 'Rute': 4, '1 Samuel': 31, '2 Samuel': 24,
  '1 Reis': 22, '2 Reis': 25, '1 Crônicas': 29, '2 Crônicas': 36, 'Esdras': 10,
  'Neemias': 13, 'Ester': 10, 'Jó': 42, 'Salmos': 150, 'Provérbios': 31,
  'Eclesiastes': 12, 'Cânticos': 8, 'Isaías': 66, 'Jeremias': 52, 'Lamentações': 5,
  'Ezequiel': 48, 'Daniel': 12, 'Oseias': 14, 'Joel': 3, 'Amós': 9,
  'Obadias': 1, 'Jonas': 4, 'Miqueias': 7, 'Naum': 3, 'Habacuque': 3,
  'Sofonias': 3, 'Ageu': 2, 'Zacarias': 14, 'Malaquias': 4,
  // Novo Testamento
  'Mateus': 28, 'Marcos': 16, 'Lucas': 24, 'João': 21, 'Atos': 28,
  'Romanos': 16, '1 Coríntios': 16, '2 Coríntios': 13, 'Gálatas': 6, 'Efésios': 6,
  'Filipenses': 4, 'Colossenses': 4, '1 Tessalonicenses': 5, '2 Tessalonicenses': 3,
  '1 Timóteo': 6, '2 Timóteo': 4, 'Tito': 3, 'Filemom': 1, 'Hebreus': 13,
  'Tiago': 5, '1 Pedro': 5, '2 Pedro': 3, '1 João': 5, '2 João': 1,
  '3 João': 1, 'Judas': 1, 'Apocalipse': 22
};

const BOOK_NAMES = Object.keys(BIBLE_STRUCTURE);

interface Verse {
  book_id: string;
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
}

const BibleBooksList: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Ref para gerenciar o foco ao navegar
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll to top when content changes
  useEffect(() => {
    if (selectedBook && selectedChapter) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        // Tenta focar no container principal para facilitar leitura via teclado
        if (containerRef.current) {
            containerRef.current.focus();
        }
    }
  }, [selectedBook, selectedChapter]);

  const loadChapter = async (book: string, chapter: number) => {
    setLoading(true);
    setError('');
    setVerses([]);
    
    try {
      const query = encodeURIComponent(`${book} ${chapter}`);
      const response = await fetch(`https://bible-api.com/${query}?translation=almeida`);
      
      if (!response.ok) throw new Error('Erro ao carregar capítulo');
      
      const data = await response.json();
      
      if (data.error) throw new Error('Capítulo não encontrado');
      
      if (data.verses && Array.isArray(data.verses)) {
        setVerses(data.verses);
      } else if (data.text) {
        setVerses([{
            book_id: '',
            book_name: book,
            chapter: chapter,
            verse: 1,
            text: data.text
        }]);
      } else {
        throw new Error('Formato de resposta inválido');
      }

    } catch (err) {
      console.error(err);
      setError('Não foi possível carregar o texto sagrado. Verifique sua conexão.');
    } finally {
      setLoading(false);
    }
  };

  const goToChapter = (book: string, chapter: number) => {
    setSelectedBook(book);
    setSelectedChapter(chapter);
    loadChapter(book, chapter);
  };

  const navigateChapter = (direction: 'next' | 'prev') => {
    if (!selectedBook || !selectedChapter) return;

    const currentBookIndex = BOOK_NAMES.indexOf(selectedBook);
    const maxChapters = BIBLE_STRUCTURE[selectedBook];
    
    if (direction === 'next') {
        if (selectedChapter < maxChapters) {
            goToChapter(selectedBook, selectedChapter + 1);
        } else if (currentBookIndex < BOOK_NAMES.length - 1) {
            const nextBook = BOOK_NAMES[currentBookIndex + 1];
            goToChapter(nextBook, 1);
        }
    } else {
        if (selectedChapter > 1) {
            goToChapter(selectedBook, selectedChapter - 1);
        } else if (currentBookIndex > 0) {
            const prevBook = BOOK_NAMES[currentBookIndex - 1];
            const prevBookChapters = BIBLE_STRUCTURE[prevBook];
            goToChapter(prevBook, prevBookChapters);
        }
    }
  };

  const resetSelection = () => {
    setSelectedBook(null);
    setSelectedChapter(null);
    setVerses([]);
  };

  const handleBookSelect = (book: string) => {
    setSelectedBook(book);
    setSelectedChapter(null);
  };

  // --- RENDERIZAÇÃO ---

  // VISTA 3: LEITOR DO CAPÍTULO
  if (selectedBook && selectedChapter) {
    const isFirstChapterOfBible = selectedBook === 'Gênesis' && selectedChapter === 1;
    const isLastChapterOfBible = selectedBook === 'Apocalipse' && selectedChapter === 22;

    return (
        <div 
            className="w-full mt-8 animate-fade-in-up" 
            ref={containerRef} 
            tabIndex={-1} 
            role="region" 
            aria-label={`Leitura de ${selectedBook} capítulo ${selectedChapter}`}
        >
             <button 
                onClick={() => setSelectedChapter(null)}
                className="flex items-center text-navy-800 hover:text-gold-500 font-bold mb-6 transition-colors group focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 rounded px-2 py-1"
                aria-label={`Voltar para seleção de capítulos de ${selectedBook}`}
            >
                <ArrowLeft className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                Voltar para {selectedBook}
            </button>

            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                {/* Header do Leitor */}
                <div className="bg-navy-900 p-4 md:p-6 flex justify-between items-center text-white sticky top-0 z-10 shadow-md">
                    <button 
                        onClick={() => navigateChapter('prev')}
                        disabled={isFirstChapterOfBible || loading}
                        className="p-2 hover:bg-gold-500 rounded-full disabled:opacity-30 disabled:hover:bg-transparent transition-colors flex items-center focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 focus:ring-offset-navy-900"
                        title="Capítulo Anterior"
                        aria-label="Capítulo Anterior"
                    >
                        <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                        <span className="hidden md:inline ml-1 text-sm font-bold">Anterior</span>
                    </button>
                    
                    <div className="text-center">
                        <h2 className="text-lg md:text-2xl font-serif font-bold tracking-wide">{selectedBook}</h2>
                        <span className="text-xs md:text-sm text-gold-500 font-bold tracking-widest uppercase" aria-label={`Capítulo ${selectedChapter}`}>Capítulo {selectedChapter}</span>
                    </div>

                    <button 
                         onClick={() => navigateChapter('next')}
                         disabled={isLastChapterOfBible || loading}
                         className="p-2 hover:bg-gold-500 rounded-full disabled:opacity-30 disabled:hover:bg-transparent transition-colors flex items-center focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 focus:ring-offset-navy-900"
                         title="Próximo Capítulo"
                         aria-label="Próximo Capítulo"
                    >
                        <span className="hidden md:inline mr-1 text-sm font-bold">Próximo</span>
                        <ChevronRight className="h-6 w-6" aria-hidden="true" />
                    </button>
                </div>

                {/* Área de Texto */}
                <div className="p-6 md:p-12 min-h-[500px]" aria-live="polite" aria-busy={loading}>
                    {loading ? (
                        <div className="flex flex-col items-center justify-center h-64 text-navy-800" role="status">
                            <Loader2 className="h-10 w-10 animate-spin text-gold-500 mb-4" aria-hidden="true" />
                            <p className="font-bold">Carregando as Escrituras...</p>
                        </div>
                    ) : error ? (
                        <div className="text-center text-red-600 bg-red-50 p-6 rounded-lg border border-red-200" role="alert">
                            <p className="font-bold">{error}</p>
                            <button 
                                onClick={() => loadChapter(selectedBook, selectedChapter)} 
                                className="mt-4 underline font-bold hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 rounded p-1"
                            >
                                Tentar Novamente
                            </button>
                        </div>
                    ) : (
                        <div className="font-serif">
                            {/* Renderização de versículos vertical */}
                            <div className="flex flex-col space-y-1">
                                {verses.map((v) => (
                                    <div key={v.verse} className="group hover:bg-yellow-50 transition-colors duration-200 rounded px-2 py-1 flex items-start">
                                        <span 
                                            className="text-gray-400 font-sans font-bold text-xs mt-1.5 w-6 text-right flex-shrink-0 select-none mr-3 group-hover:text-gold-500 transition-colors"
                                            aria-label={`Versículo ${v.verse}`}
                                        >
                                            {v.verse}
                                        </span>
                                        <p className="text-lg text-gray-800 leading-relaxed m-0">{v.text.trim()}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer do Leitor */}
                <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-between items-center">
                    <span className="text-xs text-gray-600 font-medium">Versão: Almeida</span>
                    
                    {!isLastChapterOfBible && !loading && (
                        <button 
                            onClick={() => navigateChapter('next')}
                            className="flex items-center text-navy-800 font-bold text-sm hover:text-gold-500 transition-colors ml-auto focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 rounded px-2 py-1"
                        >
                            Próximo Capítulo <ChevronRight className="h-4 w-4 ml-1" aria-hidden="true" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
  }

  // VISTA 2: SELEÇÃO DE CAPÍTULO
  if (selectedBook) {
    const chapters = Array.from({ length: BIBLE_STRUCTURE[selectedBook] }, (_, i) => i + 1);

    return (
        <div className="w-full mt-8 animate-fade-in-up">
            <button 
                onClick={resetSelection}
                className="flex items-center text-navy-800 hover:text-gold-500 font-bold mb-6 transition-colors group focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 rounded px-2 py-1"
                aria-label="Voltar para a lista de livros"
            >
                <ArrowLeft className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                Voltar aos Livros
            </button>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-navy-900 p-8 text-center">
                    <BookOpen className="h-10 w-10 text-gold-500 mx-auto mb-4" aria-hidden="true" />
                    <h2 className="text-3xl font-serif font-bold text-white">{selectedBook}</h2>
                    <p className="text-gray-300 mt-2 font-medium">Selecione o capítulo para leitura</p>
                </div>
                
                <div className="p-8">
                    <div className="grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-3" role="list" aria-label={`Capítulos de ${selectedBook}`}>
                        {chapters.map((chap) => (
                            <button
                                key={chap}
                                onClick={() => goToChapter(selectedBook, chap)}
                                className="aspect-square flex items-center justify-center rounded-lg border border-gray-200 text-navy-800 font-bold hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2"
                                aria-label={`Capítulo ${chap}`}
                            >
                                {chap}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
  }

  // VISTA 1: LISTA DE LIVROS (Padrão)
  const oldTestament = Object.keys(BIBLE_STRUCTURE).slice(0, 39);
  const newTestament = Object.keys(BIBLE_STRUCTURE).slice(39);

  return (
    <div className="w-full mt-12 animate-fade-in-up">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-navy-900 p-6 border-b border-navy-800">
          <h2 className="text-2xl font-serif font-bold text-white flex items-center">
            <Book className="h-6 w-6 mr-3 text-gold-500" aria-hidden="true" />
            Índice Bíblico
          </h2>
          <p className="text-gray-300 text-sm mt-1 font-medium">Selecione um livro para iniciar</p>
        </div>
        
        <div className="p-8">
          {/* Antigo Testamento */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-navy-800 uppercase tracking-wider border-b-2 border-gold-500 inline-block mb-6 pb-1">
              Antigo Testamento
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3" role="list" aria-label="Livros do Antigo Testamento">
              {oldTestament.map((book) => (
                <button
                  key={book}
                  onClick={() => handleBookSelect(book)}
                  className="px-4 py-3 text-sm font-bold text-gray-700 bg-gray-50 rounded-lg hover:bg-navy-800 hover:text-white hover:shadow-md transition-all duration-300 text-left flex justify-between items-center group focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2"
                  aria-label={`Ler ${book}`}
                >
                  {book}
                  <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-gold-500" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          {/* Novo Testamento */}
          <div>
            <h3 className="text-lg font-bold text-navy-800 uppercase tracking-wider border-b-2 border-gold-500 inline-block mb-6 pb-1">
              Novo Testamento
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3" role="list" aria-label="Livros do Novo Testamento">
              {newTestament.map((book) => (
                <button
                  key={book}
                  onClick={() => handleBookSelect(book)}
                  className="px-4 py-3 text-sm font-bold text-gray-700 bg-gray-50 rounded-lg hover:bg-navy-800 hover:text-white hover:shadow-md transition-all duration-300 text-left flex justify-between items-center group focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2"
                  aria-label={`Ler ${book}`}
                >
                  {book}
                  <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-gold-500" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BibleBooksList;