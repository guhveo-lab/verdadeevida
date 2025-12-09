import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ArticleCard from './components/ArticleCard';
import SingleArticle from './components/SingleArticle';
import PrayerForm from './components/PrayerForm';
import DevotionalSection from './components/DevotionalSection';
import AboutPage from './components/AboutPage';
import BibleSearchWidget from './components/BibleSearchWidget';
import BibleBooksList from './components/BibleBooksList';
import ChildrenSection from './components/ChildrenSection';
import ResourcesSection from './components/ResourcesSection';
import { Category, Article } from './types';
import { MessageCircle, Book } from 'lucide-react';

// Hero Article Data
const HERO_ARTICLE: Article = {
    id: 'hero-1',
    title: 'Avanço missionário alcança aldeias isoladas na África com tradução da Bíblia',
    excerpt: 'Escavações recentes trouxeram à luz artefatos que corroboram textos antigos sobre o reinado de um dos reis mais importantes de Judá.',
    category: 'Igreja no Mundo',
    imageUrl: 'https://picsum.photos/1200/800?grayscale',
    author: 'Redação Verdade & Vida',
    date: '14 Out 2023',
    content: `
Em um esforço histórico para levar a Palavra de Deus a todos os povos, línguas e nações, uma nova onda missionária tem alcançado regiões remotas do continente africano. O foco principal desta iniciativa é a tradução da Bíblia para dialetos locais que, até então, não possuíam qualquer registro escrito das Escrituras Sagradas.

O projeto, liderado por uma coalizão de agências missionárias internacionais, visa não apenas a evangelização, mas também o desenvolvimento comunitário integral através da alfabetização. "Quando entregamos a Bíblia na língua materna de um povo, não estamos apenas entregando um livro religoso, estamos devolvendo a dignidade e dizendo que Deus fala a língua deles", afirma o missionário Carlos Ferreira, que atua na região subsaariana há mais de 15 anos.

O impacto social é visível. Nas aldeias onde a tradução do Novo Testamento foi concluída, observou-se uma queda significativa nos índices de violência tribal e um aumento na cooperação comunitária. As igrejas locais, antes dependentes de intérpretes para entenderem a mensagem do Evangelho, agora florescem com uma teologia autóctone e profunda.

Além da tradução, o projeto inclui a construção de poços artesianos e pequenas clínicas médicas. "O Evangelho é integral. Jesus curava os enfermos e alimentava os famintos enquanto ensinava sobre o Reino", destaca a Dra. Ana Souza, médica voluntária que acompanha a equipe de tradutores.

No entanto, os desafios permanecem imensos. O isolamento geográfico, as doenças tropicais e, em algumas regiões, a hostilidade de grupos extremistas, testam diariamente a fé e a resiliência dos obreiros. Recentemente, a equipe celebrou a finalização do Evangelho de João para a etnia *Kumbali* (nome fictício por segurança), um marco celebrado com três dias de festividade na aldeia central.

"Ver um ancião de 80 anos chorar ao ouvir 'No princípio era o Verbo' em sua própria língua pela primeira vez é algo que nos faz esquecer todo o cansaço e perigo", relata Ferreira. A meta da coalizão é que, até 2033, todas as línguas ativas na região tenham pelo menos uma porção das Escrituras traduzida.

O avanço missionário na África nos lembra que a Grande Comissão não é apenas uma ordem antiga, mas uma realidade vibrante e urgente nos dias de hoje. A Igreja no mundo segue avançando, muitas vezes em silêncio e anonimato, mas transformando realidades eternas.`
};

const CHRISTMAS_ARTICLE: Article = {
    id: 'estudo-natal',
    title: 'Cristão pode celebrar o Natal? A verdade sobre a "origem pagã" que ninguém te contou',
    excerpt: 'Todo mês de dezembro a polêmica retorna. Será que estamos pecando ao reunir a família para a ceia? Uma análise profunda sobre fé e cultura.',
    category: 'Estudos',
    imageUrl: 'https://images.unsplash.com/photo-1543258103-a62bdc069649?q=80&w=2070&auto=format&fit=crop',
    author: 'Rev. Paulo Junior',
    date: '20 Dez 2023',
    content: `Todo mês de dezembro a polêmica retorna: "Cristão não deve celebrar o Natal porque a data tem origem pagã". Talvez você já tenha ouvido que a árvore, a data ou os costumes vieram de festas que não adoravam a Deus. E aí, o coração aperta: será que estamos pecando ao reunir a família para a ceia?

Se você sente esse conflito, respire fundo. A resposta não é tão simples quanto "sim" ou "não", e a Bíblia nos dá princípios surpreendentes sobre como lidar com a cultura ao nosso redor.

Vamos desmistificar isso juntos?

1. Sim, o Natal tem origens pagãs (e tudo bem)

Não vamos tapar o sol com a peneira: historicamente, o dia 25 de dezembro e muitos símbolos natalinos foram, sim, adaptados de festas pagãs antigas. Mas aqui está o "pulo do gato": se formos rejeitar tudo o que tem origem pagã, teremos que sair do planeta.

Para sermos coerentes com essa lógica de rejeição total, precisaríamos mudar muitas outras coisas:

Nossos Nomes: Nomes comuns como Marcela (deus Marte), Denis (Dionísio) ou Laura (Daphne) têm raízes na mitologia.

O Calendário: Janeiro é homenagem ao deus Jano; Fevereiro ao deus Februus. Até o nosso calendário é pagão.

A Própria Escrita Bíblica: O alfabeto hebraico moderno (usado nas Bíblias hebraicas hoje) é, na verdade, aramaico/caldeu, adotado durante o exílio na Babilônia. Deus permitiu que Seu povo usasse letras de uma cultura pagã para escrever a Sua Santa Palavra.

A lição é clara: não precisamos rejeitar algo apenas pela sua origem, mas sim avaliar o seu propósito hoje.

2. O Princípio da Substituição: Quando se torna pecado?

Então, vale tudo? Claro que não. Existe um filtro bíblico importante. O problema acontece quando uma tradição humana anula ou substitui um mandamento divino expresso.

O caso do Natal: A Bíblia não diz a data do nascimento de Jesus (não foi em dezembro) e nem ordena que não se celebre. Portanto, celebrar o Natal não está violando um mandamento de "não celebrar".

O perigo real: O erro está quando substituímos Jesus pelo Papai Noel ou pelo Consumismo. Se o "bom velhinho" ou as compras se tornam o centro, aí sim estamos trocando o Sagrado pelo profano.

3. Como celebrar um Natal verdadeiramente Cristão?

Em vez de fugir da festa, que tal ressignificá-la? Vivemos em um mundo tão secularizado que o Natal é uma das raras oportunidades em que a sociedade para para ouvir falar de um Salvador. Não seja o cristão ranzinza que perde a chance de evangelizar por causa de tecnicidades históricas.

Aqui estão 3 dicas práticas para santificar seu Natal:

A regra do "Entra um, Sai um"
O Natal não deve ser um elogio ao consumismo. Se você tem filhos, ensine: para cada brinquedo ou roupa nova que entra, um antigo (em bom estado) deve sair para doação. Não doe o que não presta; doe o que você usaria.

Jesus está no orfanato (e nas ruas)
Jesus disse que tudo o que fizermos aos pequeninos, é a Ele que fazemos (Mateus 25). Jesus não está mais na manjedoura; Ele está representado hoje no órfão, no necessitado, na pessoa em situação de rua. Que tal levar a ceia ou presentes para quem não tem nada? Isso é Natal.

Conte a verdadeira história
Reúna as crianças ao redor da mesa. Tire o foco do Papai Noel da Coca-Cola e leia Lucas 2. Faça as crianças imaginarem o que Maria e José viveram.

Conclusão

Não permita que o extremismo roube sua alegria. Celebrar o nascimento de Jesus é uma oportunidade de luz em meio às trevas. Você pode comer, trocar presentes e celebrar a família, desde que o Trono do seu coração esteja ocupado pelo Cristo vivo, e não pelas coisas deste mundo.

E você? Como sua família costuma manter Jesus no centro do Natal? Compartilhe sua tradição nos comentários!`,
    socialKit: {
        cardText: "Celebrar o Natal não é sobre a origem da data, mas sobre quem ocupa o Trono do seu coração hoje.",
        visualDescription: "Fundo minimalista cor azul marinho fosco (#1a2a44). Uma silhueta dourada fina de uma manjedoura no centro. Tipografia serifada (Playfair Display) branca para o título. Logo 'Verdade & Vida' pequeno no rodapé.",
        hashtags: ["#NatalCristão", "#TeologiaBíblica", "#FéETradição", "#VerdadeEVida", "#JesusÉoCentro"],
        caption: `Cristão pode celebrar o Natal? A verdade sobre a "origem pagã" que ninguém te contou 🎄✨

Todo mês de dezembro a polêmica retorna: "Cristão não deve celebrar o Natal porque a data tem origem pagã". Talvez você já tenha ouvido que a árvore, a data ou os costumes vieram de festas que não adoravam a Deus. E aí, o coração aperta: será que estamos pecando ao reunir a família para a ceia?

Se você sente esse conflito, respire fundo. A resposta não é tão simples quanto "sim" ou "não", e a Bíblia nos dá princípios surpreendentes sobre como lidar com a cultura ao nosso redor.

Vamos desmistificar isso juntos?

1. Sim, o Natal tem origens pagãs (e tudo bem)
Não vamos tapar o sol com a peneira: historicamente, o dia 25 de dezembro e muitos símbolos natalinos foram, sim, adaptados de festas pagãs antigas. Mas aqui está o "pulo do gato": se formos rejeitar tudo o que tem origem pagã, teremos que sair do planeta.

2. O Princípio da Substituição: Quando se torna pecado?
Então, vale tudo? Claro que não. Existe um filtro bíblico importante. O problema acontece quando uma tradição humana anula ou substitui um mandamento divino expresso. O erro está quando substituímos Jesus pelo Papai Noel ou pelo Consumismo.

3. Como celebrar um Natal verdadeiramente Cristão?
Em vez de fugir da festa, que tal ressignificá-la? Vivemos em um mundo tão secularizado que o Natal é uma das raras oportunidades em que a sociedade para para ouvir falar de um Salvador. Não seja o cristão ranzinza que perde a chance de evangelizar por causa de tecnicidades históricas.`
    }
}

const WATERS_ARTICLE: Article = {
    id: 'estudo-aguas-profundas',
    title: 'Quando as Águas Sobem: Por que Deus Permite a Aflição e Como Atravessá-la',
    excerpt: 'Uma análise profunda de Isaías 43:2. Descubra por que a promessa não é a ausência de problemas, mas a presença divina meio ao caos.',
    category: 'Estudos',
    imageUrl: 'https://images.unsplash.com/photo-1460411794035-42aac080490a?q=80&w=2070&auto=format&fit=crop',
    author: 'Rev. Lucas Silva',
    date: '25 Out 2023',
    content: `Você já sentiu como se estivesse tentando manter a cabeça fora d'água, mas as ondas continuam vindo, uma após a outra? O desemprego, o diagnóstico médico, a crise conjugal... Às vezes, a vida cristã não parece o "mar de rosas" que alguns prometeram, mas sim um oceano revolto.

Muitos de nós fomos ensinados, erroneamente, que se tivermos fé suficiente, não sofreremos. Mas então abrimos a Bíblia e encontramos Isaías 43:2: *"Quando passares pelas águas..."*. Note que o texto não diz "se", diz "quando".

Mas há uma esperança poderosa escondida neste versículo que pode mudar a forma como você encara sua dor hoje.

Contexto Histórico: Uma Carta para Exilados
Para entender a profundidade dessa promessa, precisamos voltar ao século VI a.C. O povo de Israel estava no cativeiro, na Babilônia. Eles perderam tudo: suas casas, seu templo e sua identidade. Eles olhavam ao redor e viam o poderio babilônico como um mar intransponível. Sentiam-se abandonados por Deus, punidos e sem esperança.

É nesse cenário de desespero nacional que Deus fala através do profeta Isaías. Não é uma palavra para quem está confortável em Jerusalém, mas para quem está chorando às margens dos rios da Babilônia (Salmos 137). É uma promessa para quem está no fundo do poço.

Análise do Texto: O Que Deus Realmente Prometeu?

1. A Certeza da Aflição ("Quando passares")
No hebraico, a estrutura indica uma certeza temporal. Deus não está vendendo uma ilusão. Ele reconhece a realidade das "águas" (símbolo bíblico de caos, morte e perigo iminente) e do "fogo" (provallão e juízo). Ser filho de Deus não nos blinda da realidade da vida caída.

2. A Transitoriedade da Dor ("Passares")
Esta é uma palavra chave: **Passar**. Você não foi chamado para *morar* nas águas, nem para *acampar* no fogo. A preposição indica movimento. A tribulação é um túnel, não uma caverna sem saída. Você está em trânsito.

3. A Companhia Divina ("Eu estarei contigo")
Aqui está o ouro do versículo. Deus não promete, em primeira instância, retirar as águas. Ele promete entrar nelas com você. É a teologia do *Immanuel* (Deus conosco). A diferença entre o cristão e o mundo não é a ausência de tempestades, mas a presença do Capitão no barco.

Aplicação Prática: Como Atravessar as Águas Hoje?

Se você está enfrentando um momento difícil, aqui estão 3 passos para aplicar essa verdade:

1. Pare de perguntar "Por quê?" e comece a perguntar "Quem?"
Muitas vezes, o "porquê" do sofrimento permanece um mistério. Mas o "Quem" está ao seu lado é uma certeza. Foque na natureza de Deus, não na lógica do problema.

2. Não negue a realidade, mas afirme a soberania
Fé não é fingir que não dói (isso é negação). Fé é olhar para a água subindo e dizer: "Isso é real e assustador, mas o meu Deus caminha sobre as águas".

3. Continue nadando
Como vimos, a promessa é para quem "passa". Não pare no meio da crise. Continue orando, continue indo à igreja, continue servindo. O movimento da fé é o que te leva para a outra margem.

Conclusão
As águas profundas têm dois propósitos: afogar quem está sem Deus ou lavar quem está com Ele. Para o filho de Deus, o fogo não queima para destruir, mas para refinar, removendo as impurezas e deixando o ouro brilhar. Você não está sozinho. O Criador dos mares está segurando sua mão.

*Senhor, obrigado por não me deixares sozinho nas tempestades da vida. Quando o medo tentar me paralisar, lembra-me de que Tu estás comigo no barco. Ajuda-me a ver as águas não como o meu fim, mas como o caminho para um novo nível de intimidade Contigo. Em nome de Jesus, Amém.*`,
    socialKit: {
        cardText: "A promessa de Deus não é que as águas não virão, mas que elas não te afogarão.",
        visualDescription: "Imagem de fundo: Um oceano revolto em tons escuros de azul marinho, mas com um feixe de luz dourada rompendo as nuvens e tocando a água. Texto centralizado em branco, fonte serifada elegante.",
        hashtags: ["#Isaias43", "#Esperança", "#TeologiaBíblica", "#FéNaTormenta", "#VerdadeEVida"],
        caption: `Você já sentiu como se estivesse se afogando nos problemas? 🌊

Muitos de nós gostaríamos que Deus simplesmente secasse o mar ou apagasse o fogo instantaneamente. Mas em Isaías 43:2, a promessa divina é diferente e, ousamos dizer, mais profunda.

"Quando passares pelas águas, eu estarei contigo."

Deus não promete a isenção da batalha, mas a Sua presença inegociável dentro dela.
1️⃣ "Passares": É temporário. Você está atravessando, não morando na dor.
2️⃣ "Estarei contigo": O Criador do universo entrou na tempestade com você.

Se hoje o mar está agitado, lembre-se: a água que ameaça te afogar é a mesma que Deus usa para te lavar e refinar. Você vai chegar do outro lado.

Marque alguém que precisa ler isso hoje! 👇`
    }
};

// Mock Data
const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Nova descoberta em Jerusalém confirma relato bíblico do rei Ezequias',
    excerpt: 'Escavações recentes trouxeram à luz artefatos que corroboram textos antigos sobre o reinado de um dos reis mais importantes de Judá.',
    category: 'Notícias',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    author: 'Dr. Lucas Mendes',
    date: '12 Out 2023'
  },
  {
    id: '3',
    title: 'Como manter a fé inabalável em tempos de crise global?',
    excerpt: 'Uma reflexão teológica sobre a soberania de Deus e como os cristãos podem ser luz em momentos de escuridão e incerteza.',
    category: 'Estudos',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    author: 'Rev. Paulo Junior',
    date: '09 Out 2023'
  }
];

function App() {
  const [activeTab, setActiveTab] = useState<Category>('Notícias');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Reset article view when changing tabs
  const handleTabChange = (tab: Category) => {
    setActiveTab(tab);
    setSelectedArticle(null);
  };

  const renderContent = () => {
    // If an article is selected, show it regardless of tab (but we typically select within context)
    if (selectedArticle) {
        return <SingleArticle article={selectedArticle} onBack={() => setSelectedArticle(null)} />;
    }

    switch (activeTab) {
      case 'Notícias':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Hero 
                onReadDevotional={() => setActiveTab('Devocional')} 
                onReadArticle={() => setSelectedArticle(HERO_ARTICLE)}
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Main Content Feed */}
                <div className="lg:col-span-3">
                    <div className="flex items-center mb-6 border-l-4 border-gold-500 pl-4">
                        <h2 className="text-2xl font-serif font-bold text-navy-800">
                        Últimas Atualizações
                        </h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {MOCK_ARTICLES.map((article) => (
                        <ArticleCard 
                            key={article.id} 
                            article={article} 
                            onClick={() => setSelectedArticle(article)}
                        />
                        ))}
                    </div>
                </div>

                {/* Sidebar */}
                <aside className="lg:col-span-1 space-y-8">
                    
                    {/* Bible Search Widget - Sidebar */}
                    <BibleSearchWidget />

                    {/* Prayer Widget */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <h3 className="font-serif font-bold text-xl text-navy-800 mb-2">Mural de Oração</h3>
                        <p className="text-gray-600 text-sm mb-4">Deixe seu pedido ou ore por um irmão necessitado.</p>
                        <button 
                            onClick={() => setActiveTab('Pedidos de Oração')}
                            className="w-full bg-gold-500 text-white font-bold py-3 px-4 rounded hover:bg-yellow-600 transition-colors flex items-center justify-center gap-2"
                        >
                            <MessageCircle className="h-4 w-4" />
                            Pedir Oração
                        </button>
                    </div>

                    {/* Top Reads Widget */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <h3 className="font-serif font-bold text-xl text-navy-800 mb-4">Mais Lidas</h3>
                        <ul className="space-y-4">
                            {[
                                "Profecias bíblicas e o cenário atual",
                                "Testemunho impactante de cura",
                                "O poder do jejum e oração",
                                "Família: O projeto original de Deus"
                            ].map((title, idx) => (
                                <li key={idx} className="pb-3 border-b border-gray-100 last:border-0">
                                    <a href="#" className="text-sm font-semibold text-gray-700 hover:text-gold-500 flex items-start gap-3 group">
                                        <span className="text-gold-500 font-bold">{idx + 1}.</span>
                                        <span className="group-hover:translate-x-1 transition-transform">{title}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter Widget */}
                    <div className="bg-navy-800 p-6 rounded-lg text-white">
                        <h3 className="font-serif font-bold text-xl text-white mb-2">Newsletter</h3>
                        <p className="text-blue-100 text-sm mb-4">Receba notícias e devocionais no seu e-mail.</p>
                        <input type="email" placeholder="Seu e-mail" className="w-full p-2 rounded text-navy-900 text-sm mb-2" />
                        <button className="w-full bg-white text-navy-800 font-bold py-2 rounded text-sm hover:bg-gray-100">Inscrever-se</button>
                    </div>
                </aside>
            </div>
          </div>
        );
      
      case 'Estudos':
        return (
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
            <div className="text-center mb-12">
               <span className="text-gold-500 font-bold tracking-widest uppercase text-sm">Educação Cristã</span>
               <h1 className="text-4xl font-serif font-bold text-navy-800 mt-2 mb-4">Estudos Bíblicos & Teologia</h1>
               <div className="h-1 w-20 bg-gold-500 mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Featured Christmas Study */}
              <ArticleCard 
                article={CHRISTMAS_ARTICLE} 
                onClick={() => setSelectedArticle(CHRISTMAS_ARTICLE)}
              />

              {/* New Isaiah 43 Study */}
              <ArticleCard 
                article={WATERS_ARTICLE} 
                onClick={() => setSelectedArticle(WATERS_ARTICLE)}
              />
              
              {/* Other Studies */}
              {MOCK_ARTICLES.filter(a => a.category === 'Estudos' || a.category === 'Cultura').map(article => (
                <ArticleCard 
                    key={article.id} 
                    article={article} 
                    onClick={() => setSelectedArticle(article)}
                />
              ))}
            </div>
          </main>
        );

      case 'Devocional':
        return (
            <main className="min-h-screen bg-gray-50 py-8">
                <DevotionalSection />
            </main>
        );

      case 'Bíblia':
        return (
            <main className="min-h-screen bg-gray-50 flex flex-col items-center pt-12 pb-12 px-4">
                <div className="max-w-4xl w-full">
                    <div className="text-center mb-8 animate-fade-in-up">
                        <div className="w-16 h-16 bg-navy-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg text-gold-500">
                             <Book className="h-8 w-8" />
                        </div>
                        <h1 className="text-4xl font-serif font-bold text-navy-800 mb-2">Bíblia Sagrada</h1>
                        <p className="text-gray-600 text-lg">"Lâmpada para os meus pés é tua palavra."</p>
                    </div>
                    
                    {/* Reading Plan Full Width Banner */}
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                        <div className="mb-4 md:mb-0">
                            <h3 className="font-serif font-bold text-xl text-navy-800 mb-2">Plano de Leitura Anual</h3>
                            <p className="text-gray-600">Mantenha sua vida devocional em dia com nosso plano de leitura exclusivo.</p>
                        </div>
                        <button className="bg-gold-500 text-white font-bold py-2 px-6 rounded hover:bg-yellow-600 transition-colors whitespace-nowrap">
                            Baixar Plano PDF
                        </button>
                    </div>

                    <div className="animate-fade-in-up delay-100">
                        <BibleBooksList />
                    </div>
                </div>
            </main>
        );

      case 'Infantil':
        return (
            <main className="min-h-screen bg-[#f0f9ff]">
                <ChildrenSection />
            </main>
        );
        
      case 'Recursos':
        return (
            <main className="min-h-screen bg-gray-50">
                <ResourcesSection />
            </main>
        );

      case 'Pedidos de Oração':
        return (
            <main className="min-h-screen bg-gray-50 flex flex-col items-center pt-8 pb-12">
                <PrayerForm />
            </main>
        );
        
      case 'Sobre':
        return <AboutPage />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-[#f4f4f4]">
      <Header activeTab={activeTab} setActiveTab={handleTabChange} />
      
      <div className="flex-grow">
        {renderContent()}
      </div>

      <Footer onNavigate={handleTabChange} />
    </div>
  );
}

export default App;