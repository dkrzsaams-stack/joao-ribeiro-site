import React from 'react';
import { Phone, Mail, Instagram, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';

const Contato = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Entre em Contato</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Pronto para transformar seus sonhos em realidade? Entre em contato e vamos conversar sobre seu projeto.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Phone className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>Telefone</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Ligue agora e tire suas dúvidas</p>
                <a 
                  href="tel:+5562994571427" 
                  className="text-blue-600 hover:text-blue-800 font-semibold"
                >
                  (62) 99457-1427
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <MessageCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle>WhatsApp</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Conversa rápida e prática</p>
                <a 
                  href="https://wa.me/5562994571427" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 font-semibold"
                >
                  Chamar no WhatsApp
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Mail className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>E-mail</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Envie sua mensagem detalhada</p>
                <a 
                  href="mailto:joaob_mx@hotmail.com" 
                  className="text-purple-600 hover:text-purple-800 font-semibold"
                >
                  joaob_mx@hotmail.com
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Instagram className="w-12 h-12 text-pink-600 mx-auto mb-4" />
                <CardTitle>Instagram</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Acompanhe nossos projetos</p>
                <a 
                  href="https://instagram.com/joaoribeiro.arq" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-800 font-semibold"
                >
                  @joaoribeiro.arq
                </a>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Vamos começar seu projeto?</h3>
              <p className="text-gray-600 mb-6">
                Entre em contato através do canal de sua preferência. Estou aqui para transformar seus sonhos em realidade!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://wa.me/5562994571427?text=Olá! Gostaria de solicitar um orçamento para meu projeto arquitetônico." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="cta-primary inline-flex items-center justify-center"
                >
                  <MessageCircle className="mr-2" size={20} />
                  Solicitar Orçamento
                </a>
                <a 
                  href="/orcamento"
                  className="cta-secondary inline-flex items-center justify-center"
                >
                  Calcular Orçamento Online
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contato;
