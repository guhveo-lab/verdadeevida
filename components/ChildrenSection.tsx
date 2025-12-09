import React, { useState } from 'react';
import { Star, Download, Heart, Moon, BookOpen, Smile, ChevronRight, X } from 'lucide-react';

interface Story {
  id: number;
  title: string;
  duration: string;
  image: string;
  content: string;
}

const STORIES: Story[] = [
  {
    id: 1,
    title: "A Grande Arca de Noé",
    duration: "5 min",
    image: "https://images.unsplash.com/photo-1597926596956-621e25081836?q=80&w=2070&auto=format&fit=crop",
    content: `Há muito, muito tempo, o mundo estava muito triste. As pessoas haviam esquecido de Papai do Céu. Mas havia um homem chamado Noé que amava muito a Deus.

Um dia, Deus disse a Noé: "Noé, construa um grande barco, uma arca! Vou mandar muita chuva para lavar a terra."

Noé obedeceu. Ele pegou madeira e martelos. TOC, TOC, TOC! Todo mundo ria dele, mas ele continuava construindo.

Quando a arca ficou pronta, Deus disse: "Agora chame os animais, dois de cada tipo". E lá vieram eles! Leões, elefantes, girafas com pescoços compridos e até pinguins!

Então a chuva começou. PLIC, PLOC. Choveu por 40 dias! Mas dentro da arca, Noé e os bichinhos estavam quentinhos e seguros. Deus cuidou deles.

Quando a chuva parou, um lindo arco-íris apareceu no céu. Era a promessa de Deus de que Ele sempre cuidaria de nós.`
  },
  {
    id: 2,
    title: "O Menino Davi e o Gigante",
    duration: "4 min",
    image: "https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=2069&auto=format&fit=crop",
    content: `Davi era um menino pequeno que cuidava de ovelhas. Ele tocava harpa e cantava lindas músicas para Deus.

Um dia, apareceu um gigante malvado chamado Golias. Ele era enorme! Ele gritava: "Quem vai lutar comigo?". Todos os soldados fortes ficaram com muito medo e se esconderam.

Mas Davi disse: "Eu vou! Deus está comigo!"

O rei quis dar uma armadura pesada para Davi, mas não serviu. Davi pegou apenas cinco pedrinhas lisas no riacho e sua funda.

Golias riu de Davi: "Você é só um menino!". Mas Davi respondeu: "Você vem com espada, mas eu vou em nome do Senhor!"

Davi girou sua funda... ZUUM! A pedrinha voou e ACERTOU a testa do gigante. PIMBA! O gigante caiu no chão.

Davi venceu porque confiava em Papai do Céu. Mesmo sendo pequeno, com Deus você pode vencer qualquer gigante!`
  },
  {
    id: 3,
    title: "Daniel e os Leões Dorminhocos",
    duration: "3 min",
    image: "https://images.unsplash.com/photo-1628147683416-52c672b14371?q=80&w=1974&auto=format&fit=crop",
    content: `Daniel era um homem que orava a Deus três vezes todos os dias. Ele abria a janela e falava com o Papai do Céu.

Mas alguns homens invejosos fizeram uma lei proibindo orar. Daniel não parou. Ele amava conversar com Deus.

O rei teve que jogar Daniel numa cova cheia de leões famintos! Todos pensaram: "Oh não! Pobre Daniel".

Mas sabe o que aconteceu? Deus mandou um anjo para fechar a boca dos leões. Os leões ficaram mansinhos, como gatinhos, e alguns até dormiram! Daniel passou a noite inteirinha lá, sem nenhum arranhão.

De manhã, o rei correu para ver. "Daniel, seu Deus te salvou?". Daniel respondeu: "Sim, meu Deus enviou seu anjo!".

O rei ficou tão feliz que mandou todo mundo adorar ao Deus de Daniel.`
  }
];

const ChildrenSection: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  return (
    <div className="animate-fade-in-up pb-16">
      {/* Header Lúdico */}
      <div className="bg-gradient-to-r from-blue-400 to-indigo-500 text-white py-16 text-center relative overflow-hidden rounded-b-[3rem] shadow-lg mb-12">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
             <div className="absolute top-10 left-10"><Star size={40} /></div>
             <div className="absolute bottom-10 right-10"><Moon size={40} /></div>
             <div className="absolute top-20 right-20"><Smile size={40} /></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
            <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-4 inline-block backdrop-blur-sm">
                Área Infantil
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 drop-shadow-md">
                Pequenos Discípulos
            </h1>
            <p className="text-xl md:text-2xl text-blue-50 font-medium max-w-2xl mx-auto">
                Aprendendo sobre o amor de Deus com histórias, cores e muita alegria!
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Seção 1: Histórias Bíblicas */}
        <section>
            <div className="flex items-center mb-8">
                <div className="bg-indigo-100 p-3 rounded-full mr-4 text-indigo-600">
                    <Moon className="h-8 w-8" />
                </div>
                <div>
                    <h2 className="text-3xl font-serif font-bold text-navy-800">Hora de Dormir</h2>
                    <p className="text-gray-500">Histórias bíblicas perfeitas para ler antes do sono.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {STORIES.map(story => (
                    <div 
                        key={story.id} 
                        onClick={() => setSelectedStory(story)}
                        className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
                    >
                        <div className="h-48 overflow-hidden relative">
                            <img src={story.image} alt={story.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
                            <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center">
                                <ClockIcon className="w-3 h-3 mr-1" />
                                {story.duration}
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-navy-800 mb-2 group-hover:text-indigo-600 transition-colors">{story.title}</h3>
                            <p className="text-gray-500 text-sm mb-4 line-clamp-2">{story.content}</p>
                            <button className="text-indigo-600 font-bold text-sm uppercase tracking-wide flex items-center">
                                Ler História <ChevronRight className="h-4 w-4 ml-1" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* Seção 2: Desenhos para Colorir */}
        <section className="bg-yellow-50 rounded-3xl p-8 md:p-12 border border-yellow-100 relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex items-center mb-8">
                    <div className="bg-yellow-200 p-3 rounded-full mr-4 text-yellow-700">
                        <Smile className="h-8 w-8" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-navy-800">Vamos Colorir?</h2>
                        <p className="text-gray-600">Baixe desenhos bíblicos para imprimir e pintar.</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {['A Criação', 'Arca de Noé', 'Nascimento de Jesus', 'O Bom Pastor'].map((item, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-xl shadow-sm text-center border-2 border-transparent hover:border-gold-500 transition-all">
                            <div className="aspect-[3/4] bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-300">
                                <ImageIcon className="h-12 w-12" />
                            </div>
                            <h4 className="font-bold text-navy-800 mb-3">{item}</h4>
                            <button className="w-full bg-gold-500 text-white font-bold py-2 rounded-lg text-sm hover:bg-yellow-600 flex items-center justify-center gap-2">
                                <Download className="h-4 w-4" /> PDF
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Seção 3: Dicas para Pais */}
        <section>
            <div className="flex items-center mb-8">
                <div className="bg-navy-100 p-3 rounded-full mr-4 text-navy-800">
                    <Heart className="h-8 w-8" />
                </div>
                <div>
                    <h2 className="text-3xl font-serif font-bold text-navy-800">Espaço dos Pais</h2>
                    <p className="text-gray-500">Recursos para o discipulado no lar.</p>
                </div>
            </div>

            <div className="bg-white border-l-4 border-navy-800 rounded-r-xl shadow-md p-8 flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-1">
                    <span className="text-gold-500 font-bold uppercase tracking-wider text-xs mb-2 block">Dica da Semana</span>
                    <h3 className="text-2xl font-serif font-bold text-navy-800 mb-4">Como fazer o culto doméstico com crianças agitadas?</h3>
                    <div className="prose text-gray-600 text-justify">
                        <p className="mb-4">Muitos pais desistem do culto doméstico porque imaginam que precisa ser um momento solene e longo. Com crianças pequenas, o segredo é: <strong>breve, visual e interativo</strong>.</p>
                        <ul className="space-y-2 mb-4 list-disc pl-5">
                            <li><strong>Tempo Curto:</strong> 10 a 15 minutos é suficiente para crianças menores de 7 anos.</li>
                            <li><strong>Encene:</strong> Use bonecos ou faça eles atuarem a história.</li>
                            <li><strong>Cante:</strong> Músicas fixam a teologia no coração muito mais rápido que sermões.</li>
                        </ul>
                        <p>Não busque perfeição, busque constância. É melhor 5 minutos de Deus todo dia do que 1 hora uma vez por mês.</p>
                    </div>
                </div>
                <div className="w-full md:w-1/3 bg-navy-50 p-6 rounded-xl">
                    <h4 className="font-bold text-navy-900 mb-4 flex items-center"><BookOpen className="h-4 w-4 mr-2"/> Leitura Recomendada</h4>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start">
                            <span className="text-gold-500 mr-2">1.</span>
                            <span className="text-gray-700 hover:text-navy-800 cursor-pointer">Pastoreando o Coração da Criança</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-gold-500 mr-2">2.</span>
                            <span className="text-gray-700 hover:text-navy-800 cursor-pointer">A Bíblia de Jesus (Infantil)</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-gold-500 mr-2">3.</span>
                            <span className="text-gray-700 hover:text-navy-800 cursor-pointer">Ensina-me a Orar</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>

      </div>

      {/* Story Modal */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/90 backdrop-blur-sm animate-fade-in-up">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl">
                <button 
                    onClick={() => setSelectedStory(null)}
                    className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors z-10"
                >
                    <X className="h-6 w-6 text-gray-600" />
                </button>
                
                <div className="h-64 relative">
                    <img src={selectedStory.image} alt={selectedStory.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-8 text-white">
                        <h2 className="text-3xl font-serif font-bold mb-2">{selectedStory.title}</h2>
                        <div className="flex items-center text-sm font-medium bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full w-fit">
                            <ClockIcon className="w-4 h-4 mr-1" /> Leitura: {selectedStory.duration}
                        </div>
                    </div>
                </div>
                
                <div className="p-8 md:p-10">
                    <div className="prose prose-lg text-gray-700 leading-relaxed whitespace-pre-line font-sans">
                        {selectedStory.content}
                    </div>
                    
                    <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center">
                        <button 
                            onClick={() => setSelectedStory(null)}
                            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-200"
                        >
                            Terminar Leitura
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

// Helper Icons
const ClockIcon = ({className}: {className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const ImageIcon = ({className}: {className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

export default ChildrenSection;