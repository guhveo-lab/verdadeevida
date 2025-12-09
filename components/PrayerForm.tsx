import React, { useState } from 'react';
import { Send, Lock } from 'lucide-react';

const PrayerForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitted(false);
      alert("Seu pedido de oração foi recebido. Estaremos orando por você.");
    }, 3000);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md my-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-serif font-bold text-navy-900 mb-2">Pedidos de Oração</h2>
        <p className="text-gray-600">"Orai uns pelos outros, para que sareis." - Tiago 5:16</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Seu Nome</label>
            <input 
              required
              type="text" 
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-navy-800 focus:border-transparent outline-none transition"
              placeholder="João Silva"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Seu E-mail</label>
            <input 
              required
              type="email" 
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-navy-800 focus:border-transparent outline-none transition"
              placeholder="joao@exemplo.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Seu Pedido</label>
          <textarea 
            required
            rows={5}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-navy-800 focus:border-transparent outline-none transition resize-none"
            placeholder="Compartilhe sua situação para que possamos orar..."
          ></textarea>
        </div>

        <div className="flex items-center">
          <input 
            id="private" 
            type="checkbox" 
            className="h-4 w-4 text-navy-900 focus:ring-navy-800 border-gray-300 rounded"
          />
          <label htmlFor="private" className="ml-2 block text-sm text-gray-700 flex items-center">
            <Lock className="h-3 w-3 mr-1 text-gray-500" /> Manter este pedido privado (apenas pastores lerão)
          </label>
        </div>

        <button 
          type="submit" 
          disabled={submitted}
          className={`w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white ${submitted ? 'bg-green-600' : 'bg-navy-900 hover:bg-navy-800'} transition-colors duration-300 shadow-lg`}
        >
          {submitted ? (
            "Enviado com Sucesso!"
          ) : (
            <>
              <Send className="h-5 w-5 mr-2" />
              Enviar Pedido
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default PrayerForm;