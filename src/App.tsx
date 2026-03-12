import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageCircle, MapPin, Clock, Calendar, ShieldCheck, HeartPulse, Activity, Stethoscope, ChevronRight, CheckCircle2 } from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "", id }: { children: React.ReactNode, delay?: number, className?: string, id?: string }) => (
  <motion.div
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const phoneNumber = "(11) 3000-0000";
  const whatsappNumber = "(11) 99999-0000";
  
  return (
    <div className="min-h-screen flex flex-col font-sans text-text-main bg-clean-bg">
      {/* A. TOP CONTACT BAR */}
      <div className="bg-medical-blue text-white py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <a href={`tel:${phoneNumber.replace(/\D/g, '')}`} className="flex items-center gap-2 text-lg hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-white rounded px-2 py-1">
            <Phone className="w-5 h-5" />
            <span>{phoneNumber}</span>
          </a>
          <a href={`https://wa.me/5511999990000`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-lg font-medium bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-white">
            <MessageCircle className="w-5 h-5" />
            <span>Agendar pelo WhatsApp</span>
          </a>
        </div>
      </div>

      {/* B. HEADER / NAVBAR */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-medical-blue rounded-xl flex items-center justify-center text-white">
              <HeartPulse className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-medical-blue leading-tight">Clínica Vida</h1>
              <p className="text-sm text-text-secondary">Diagnóstico por Imagem</p>
            </div>
          </div>
          
          <nav className="hidden lg:flex items-center gap-8 text-lg font-medium text-text-secondary">
            <a href="#mamografia" className="hover:text-medical-blue transition-colors px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-medical-blue">Mamografia</a>
            <a href="#densitometria" className="hover:text-medical-blue transition-colors px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-medical-blue">Densitometria Óssea</a>
            <a href="#sobre" className="hover:text-medical-blue transition-colors px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-medical-blue">Sobre a Clínica</a>
            <a href="#contato" className="hover:text-medical-blue transition-colors px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-medical-blue">Contato</a>
          </nav>

          <a href="#agendar" className="hidden md:flex items-center justify-center bg-medical-orange hover:bg-medical-orange-hover text-white text-xl font-medium px-8 h-14 rounded-xl transition-colors shadow-sm focus:outline-none focus:ring-4 focus:ring-medical-orange/30">
            Agendar Exame
          </a>
        </div>
      </header>

      <main className="flex-grow">
        {/* C. HERO SECTION (TRUST FIRST) */}
        <section className="relative min-h-[70vh] flex items-center bg-white overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=2070&auto=format&fit=crop" 
              alt="Ambiente moderno e acolhedor de clínica médica" 
              className="w-full h-full object-cover object-center opacity-40"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-24">
            <div className="max-w-3xl">
              <FadeIn>
                <h2 className="text-5xl md:text-6xl font-bold text-text-main leading-tight mb-6">
                  Mamografia e Densitometria Óssea com Segurança e Precisão
                </h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-xl md:text-2xl text-text-secondary mb-10 leading-relaxed">
                  Detecção precoce salva vidas.<br/>
                  Realize seus exames em uma clínica moderna, com profissionais especializados.
                </p>
              </FadeIn>
              
              <FadeIn delay={0.2} className="flex flex-col sm:flex-row gap-4 mb-8">
                <a href="#agendar" className="flex items-center justify-center bg-medical-orange hover:bg-medical-orange-hover text-white text-xl font-medium px-8 h-16 rounded-xl transition-colors shadow-md focus:outline-none focus:ring-4 focus:ring-medical-orange/30">
                  Agendar Mamografia
                </a>
                <a href="#agendar" className="flex items-center justify-center bg-medical-blue hover:bg-medical-blue/90 text-white text-xl font-medium px-8 h-16 rounded-xl transition-colors shadow-md focus:outline-none focus:ring-4 focus:ring-medical-blue/30">
                  Agendar Densitometria Óssea
                </a>
              </FadeIn>
              
              <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-lg text-text-secondary font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-medical-blue" />
                  <span>Atendimento humanizado</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-medical-blue" />
                  <span>Equipamentos modernos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-medical-blue" />
                  <span>Resultados confiáveis</span>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* D. WHY THESE EXAMS MATTER */}
        <section className="py-20 lg:py-28 bg-support-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-medical-blue">
                Por que realizar esses exames regularmente?
              </h2>
            </FadeIn>
            
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
              <FadeIn delay={0.1} className="bg-white p-10 rounded-3xl shadow-sm border border-medical-blue/10">
                <div className="w-20 h-20 bg-support-blue rounded-2xl flex items-center justify-center mb-8">
                  <Activity className="w-10 h-10 text-medical-blue" />
                </div>
                <h3 className="text-3xl font-bold mb-6">Mamografia</h3>
                <p className="text-xl text-text-secondary leading-relaxed mb-6">
                  A mamografia é o principal exame para detectar o câncer de mama precocemente.
                </p>
                <p className="text-xl text-text-secondary leading-relaxed font-medium">
                  Quando identificado cedo, as chances de tratamento e cura são muito maiores.
                </p>
              </FadeIn>

              <FadeIn delay={0.2} className="bg-white p-10 rounded-3xl shadow-sm border border-medical-blue/10">
                <div className="w-20 h-20 bg-support-blue rounded-2xl flex items-center justify-center mb-8">
                  <ShieldCheck className="w-10 h-10 text-medical-blue" />
                </div>
                <h3 className="text-3xl font-bold mb-6">Densitometria Óssea</h3>
                <p className="text-xl text-text-secondary leading-relaxed mb-6">
                  A densitometria óssea mede a densidade dos ossos e ajuda a identificar osteoporose.
                </p>
                <p className="text-xl text-text-secondary leading-relaxed font-medium">
                  Detectar a perda óssea cedo ajuda a prevenir fraturas e complicações.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* E. SERVICES SECTION */}
        <section id="servicos" className="py-20 lg:py-28 bg-clean-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              <FadeIn id="mamografia" className="bg-white rounded-3xl overflow-hidden shadow-md border border-gray-100 flex flex-col">
                <div className="h-72 w-full relative">
                  <img 
                    src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop" 
                    alt="Equipamento de Mamografia" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-10 flex flex-col flex-grow">
                  <h3 className="text-3xl font-bold mb-6">Mamografia</h3>
                  <p className="text-xl text-text-secondary mb-4">
                    Exame de imagem que avalia o tecido mamário e permite detectar alterações precoces.
                  </p>
                  <p className="text-xl text-text-main font-medium mb-10">
                    Indicado principalmente para mulheres a partir dos 40 anos.
                  </p>
                  <div className="mt-auto pt-4">
                    <a href="#agendar" className="inline-flex items-center justify-center w-full sm:w-auto bg-medical-orange hover:bg-medical-orange-hover text-white text-xl font-medium px-10 h-16 rounded-xl transition-colors focus:outline-none focus:ring-4 focus:ring-medical-orange/30">
                      Agendar Mamografia
                    </a>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.1} id="densitometria" className="bg-white rounded-3xl overflow-hidden shadow-md border border-gray-100 flex flex-col">
                <div className="h-72 w-full relative">
                  <img 
                    src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=2064&auto=format&fit=crop" 
                    alt="Equipamento de Densitometria Óssea" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-10 flex flex-col flex-grow">
                  <h3 className="text-3xl font-bold mb-6">Densitometria Óssea</h3>
                  <p className="text-xl text-text-secondary mb-4">
                    Exame que mede a densidade mineral dos ossos e identifica osteoporose.
                  </p>
                  <p className="text-xl text-text-main font-medium mb-10">
                    Recomendado principalmente após os 50 anos.
                  </p>
                  <div className="mt-auto pt-4">
                    <a href="#agendar" className="inline-flex items-center justify-center w-full sm:w-auto bg-medical-blue hover:bg-medical-blue/90 text-white text-xl font-medium px-10 h-16 rounded-xl transition-colors focus:outline-none focus:ring-4 focus:ring-medical-blue/30">
                      Agendar Densitometria
                    </a>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* F. TRUST SECTION */}
        <section id="sobre" className="py-20 lg:py-28 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-medical-blue">
                Por que escolher nossa clínica?
              </h2>
            </FadeIn>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
              <FadeIn delay={0.1} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-support-blue rounded-full flex items-center justify-center mb-6">
                  <Activity className="w-10 h-10 text-medical-blue" />
                </div>
                <h4 className="text-2xl font-bold mb-4">Tecnologia moderna</h4>
                <p className="text-lg text-text-secondary">Equipamentos atualizados para exames precisos.</p>
              </FadeIn>
              
              <FadeIn delay={0.2} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-support-blue rounded-full flex items-center justify-center mb-6">
                  <Stethoscope className="w-10 h-10 text-medical-blue" />
                </div>
                <h4 className="text-2xl font-bold mb-4">Profissionais especializados</h4>
                <p className="text-lg text-text-secondary">Equipe experiente em diagnóstico por imagem.</p>
              </FadeIn>
              
              <FadeIn delay={0.3} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-support-blue rounded-full flex items-center justify-center mb-6">
                  <HeartPulse className="w-10 h-10 text-medical-blue" />
                </div>
                <h4 className="text-2xl font-bold mb-4">Atendimento humanizado</h4>
                <p className="text-lg text-text-secondary">Cuidado, respeito e atenção com cada paciente.</p>
              </FadeIn>
              
              <FadeIn delay={0.4} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-support-blue rounded-full flex items-center justify-center mb-6">
                  <Calendar className="w-10 h-10 text-medical-blue" />
                </div>
                <h4 className="text-2xl font-bold mb-4">Agendamento fácil</h4>
                <p className="text-lg text-text-secondary">Marque seu exame rapidamente por telefone ou WhatsApp.</p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* G. HOW TO SCHEDULE */}
        <section className="py-20 lg:py-28 bg-support-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-medical-blue">
                Agendar seu exame é simples
              </h2>
            </FadeIn>
            
            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connecting line for desktop */}
              <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-1 bg-medical-blue/20 z-0"></div>
              
              <FadeIn delay={0.1} className="relative z-10 flex flex-col items-center text-center bg-white p-8 rounded-3xl shadow-sm border border-medical-blue/10">
                <div className="w-24 h-24 bg-medical-blue text-white rounded-full flex items-center justify-center text-3xl font-bold mb-8 shadow-md border-4 border-white">
                  1
                </div>
                <h4 className="text-2xl font-bold mb-4">Entre em contato</h4>
                <p className="text-lg text-text-secondary">pelo WhatsApp ou telefone.</p>
              </FadeIn>
              
              <FadeIn delay={0.2} className="relative z-10 flex flex-col items-center text-center bg-white p-8 rounded-3xl shadow-sm border border-medical-blue/10">
                <div className="w-24 h-24 bg-medical-blue text-white rounded-full flex items-center justify-center text-3xl font-bold mb-8 shadow-md border-4 border-white">
                  2
                </div>
                <h4 className="text-2xl font-bold mb-4">Escolha o horário</h4>
                <p className="text-lg text-text-secondary">o melhor horário disponível para você.</p>
              </FadeIn>
              
              <FadeIn delay={0.3} className="relative z-10 flex flex-col items-center text-center bg-white p-8 rounded-3xl shadow-sm border border-medical-blue/10">
                <div className="w-24 h-24 bg-medical-blue text-white rounded-full flex items-center justify-center text-3xl font-bold mb-8 shadow-md border-4 border-white">
                  3
                </div>
                <h4 className="text-2xl font-bold mb-4">Realize seu exame</h4>
                <p className="text-lg text-text-secondary">com tranquilidade e segurança.</p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* H. LOCATION */}
        <section id="contato" className="py-20 lg:py-28 bg-clean-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <FadeIn>
                <h2 className="text-3xl md:text-4xl font-bold mb-10 text-medical-blue">
                  Onde estamos
                </h2>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-support-blue rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-7 h-7 text-medical-blue" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold mb-2">Endereço</h4>
                      <p className="text-xl text-text-secondary leading-relaxed">
                        Av. Paulista, 1000 - Bela Vista<br/>
                        São Paulo - SP, 01310-100
                      </p>
                      <p className="text-lg text-medical-blue font-medium mt-2">
                        Estacionamento gratuito no local.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-support-blue rounded-xl flex items-center justify-center shrink-0">
                      <Clock className="w-7 h-7 text-medical-blue" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold mb-2">Horário de Funcionamento</h4>
                      <p className="text-xl text-text-secondary leading-relaxed">
                        Segunda a Sexta<br/>
                        08:00 – 18:00
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
              
              <FadeIn delay={0.2} className="h-96 lg:h-[500px] w-full bg-gray-200 rounded-3xl overflow-hidden shadow-md border border-gray-100">
                {/* Placeholder for Map - using an image to represent a map for simplicity and performance */}
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
                  alt="Mapa de localização da clínica" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </FadeIn>
            </div>
          </div>
        </section>

        {/* I. FINAL CTA */}
        <section id="agendar" className="py-20 lg:py-28 bg-medical-blue text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Cuide da sua saúde hoje
              </h2>
              <p className="text-2xl text-support-blue mb-12">
                Agende seu exame de forma rápida e segura.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <a href={`https://wa.me/5511999990000`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-medical-orange hover:bg-medical-orange-hover text-white text-2xl font-medium px-10 h-20 rounded-2xl transition-colors shadow-lg focus:outline-none focus:ring-4 focus:ring-white/30">
                  <MessageCircle className="w-8 h-8" />
                  Agendar Meu Exame
                </a>
                <a href={`tel:${phoneNumber.replace(/\D/g, '')}`} className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white text-2xl font-medium px-10 h-20 rounded-2xl transition-colors border-2 border-white/20 focus:outline-none focus:ring-4 focus:ring-white/30">
                  <Phone className="w-8 h-8" />
                  Ligar para a Clínica
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      {/* J. FOOTER */}
      <footer className="bg-white py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-medical-blue rounded-lg flex items-center justify-center text-white">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-medical-blue">Clínica Vida</h3>
              <p className="text-sm text-text-secondary">Atendimento dedicado à saúde e prevenção.</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 text-lg text-text-secondary">
            <a href={`tel:${phoneNumber.replace(/\D/g, '')}`} className="hover:text-medical-blue transition-colors focus:outline-none focus:underline">{phoneNumber}</a>
            <span className="hidden sm:inline text-gray-300">|</span>
            <a href={`https://wa.me/5511999990000`} target="_blank" rel="noopener noreferrer" className="hover:text-medical-blue transition-colors focus:outline-none focus:underline">WhatsApp: {whatsappNumber}</a>
            <span className="hidden sm:inline text-gray-300">|</span>
            <a href="mailto:contato@clinicavida.com.br" className="hover:text-medical-blue transition-colors focus:outline-none focus:underline">contato@clinicavida.com.br</a>
          </div>
          
          <div>
            <a href="#" className="text-lg text-text-secondary hover:text-medical-blue transition-colors focus:outline-none focus:underline">Política de Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
