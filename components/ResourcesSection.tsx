import React, { useState } from 'react';
import { Download, Lock, CheckCircle, Smartphone, Book, FileText, X } from 'lucide-react';

interface Resource {
  id: string;
  type: 'ebook' | 'plan' | 'wallpaper';
  title: string;
  description: string;
  image: string;
  fileSize?: string;
}

const RESOURCES: Resource[] = [
  {
    id: 'plan-1',
    type: 'plan',
    title: 'Novo Testamento em 6 Meses',
    description: 'Um cronograma diário equilibrado para você ler todo o NT. Ideal para novos convertidos ou para retomar o hábito.',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1973&auto=format&fit=crop',
    fileSize: '1.2 MB'
  },
  {
    id: 'ebook-1',
    type: 'ebook',
    title: '10 Dias de Oração pela Família',
    description: 'Um guia devocional prático com motivos específicos de oração para restaurar o altar da sua casa.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1974&auto=format&fit=crop',
    fileSize: '3.5 MB'
  },
  {
    id: 'wall-1',
    type: 'wallpaper',
    title: 'Pack Wallpapers: Salmos',
    description: '5 fundos de tela em alta definição com versículos bíblicos para edificar seu dia toda vez que olhar o celular.',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop',
    fileSize: '15 MB (Zip)'
  },
  {
    id: 'plan-2',
    type: 'plan',
    title: 'Jejum de Daniel: Guia Completo',
    description: 'Entenda o propósito, o cardápio e o foco espiritual para 21 dias de consagração.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop',
    fileSize: '2.0 MB'
  }
];

const ResourcesSection: React.FC = () => {
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [formStep, setFormStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleDownloadClick = (resource: Resource) => {
    setSelectedResource(resource);
    setFormStep('form');
    setFormData({ name: '', email: '' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de envio para API de Marketing (ex: Mailchimp, RD Station)
    setTimeout(() => {
      setFormStep('success');
    }, 1000);
  };

  return (
    <div className="animate-fade-in-up pb-16">
      {/* Hero Header */}
      <div className="bg-navy-900 text-white py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="Library" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-4 block">Materiais Exclusivos</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Cresça na Graça e no Conhecimento</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Disponibilizamos gratuitamente ferramentas para auxiliar sua caminhada cristã, estudos e vida devocional.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        
        {/* Grid de Recursos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESOURCES.map((resource) => (
            <div key={resource.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden flex flex-col hover:-translate-y-2 transition-transform duration-300">
              <div className="h-48 relative overflow-hidden group">
                <img src={resource.image} alt={resource.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent"></div>
                <div className="absolute top-3 right-3 bg-white text-navy-800 p-2 rounded-full shadow-md">
                   {resource.type === 'ebook' && <Book className="h-5 w-5" />}
                   {resource.type === 'plan' && <FileText className="h-5 w-5" />}
                   {resource.type === 'wallpaper' && <Smartphone className="h-5 w-5" />}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-navy-800 mb-2 leading-tight">{resource.title}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-1">{resource.description}</p>
                
                <div className="pt-4 border-t border-gray-100">
                    <button 
                        onClick={() => handleDownloadClick(resource)}
                        className="w-full bg-navy-800 text-white font-bold py-3 rounded-lg hover:bg-gold-500 hover:text-navy-900 transition-all duration-300 flex items-center justify-center gap-2 group"
                    >
                        <Download className="h-4 w-4 group-hover:animate-bounce" />
                        Baixar Grátis
                    </button>
                    {resource.fileSize && (
                        <p className="text-center text-xs text-gray-400 mt-2">Tamanho: {resource.fileSize}</p>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Banner Extra */}
        <div className="mt-16 bg-gold-500 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between text-navy-900 shadow-xl">
            <div className="mb-6 md:mb-0 md:mr-8 text-center md:text-left">
                <h2 className="text-3xl font-serif font-bold mb-2">Quer receber novidades no WhatsApp?</h2>
                <p className="font-medium opacity-90">Junte-se ao nosso canal VIP e receba versículos e notícias em primeira mão.</p>
            </div>
            <button className="bg-navy-900 text-white px-8 py-4 rounded-full font-bold hover:bg-navy-800 transition-colors shadow-lg whitespace-nowrap">
                Entrar no Grupo VIP
            </button>
        </div>

      </div>

      {/* Modal de Lead Magnet */}
      {selectedResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm animate-fade-in-up">
            <div className="bg-white rounded-2xl max-w-md w-full relative shadow-2xl overflow-hidden">
                <button 
                    onClick={() => setSelectedResource(null)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors z-10"
                >
                    <X className="h-6 w-6" />
                </button>

                {formStep === 'form' ? (
                    <div className="p-8">
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-gold-500">
                                <Lock className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-navy-800">Desbloquear Download</h3>
                            <p className="text-gray-600 text-sm mt-2">
                                Para baixar <strong>"{selectedResource.title}"</strong>, informe seus dados abaixo. Fique tranquilo, odiamos spam.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-navy-800 mb-1">Seu Nome</label>
                                <input 
                                    type="text" 
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none bg-gray-50"
                                    placeholder="Como gostaria de ser chamado?"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-navy-800 mb-1">Seu Melhor E-mail</label>
                                <input 
                                    type="email" 
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none bg-gray-50"
                                    placeholder="exemplo@email.com"
                                />
                            </div>
                            
                            <button 
                                type="submit"
                                className="w-full bg-gold-500 text-navy-900 font-bold py-4 rounded-lg hover:bg-yellow-600 transition-colors shadow-md mt-2"
                            >
                                Liberar Acesso Agora
                            </button>
                        </form>
                        <p className="text-center text-xs text-gray-400 mt-4">
                            Ao continuar, você concorda em receber nossos devocionais semanais.
                        </p>
                    </div>
                ) : (
                    <div className="p-8 text-center bg-navy-50">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600 animate-bounce">
                            <CheckCircle className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-navy-800 mb-2">Sucesso!</h3>
                        <p className="text-gray-600 mb-6">
                            O material <strong>{selectedResource.title}</strong> foi enviado para <strong>{formData.email}</strong>.
                        </p>
                        
                        <div className="bg-white p-4 rounded border border-gray-200 mb-6">
                            <p className="text-sm text-gray-500 mb-2">Link direto temporário:</p>
                            <a href="#" className="text-gold-500 font-bold underline hover:text-navy-800 break-all">
                                https://verdadeevida.com.br/download/{selectedResource.id}/file.pdf
                            </a>
                        </div>

                        <button 
                            onClick={() => setSelectedResource(null)}
                            className="text-navy-800 font-bold hover:underline"
                        >
                            Fechar Janela
                        </button>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};

export default ResourcesSection;