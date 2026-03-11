import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { 
  Flame, 
  Zap, 
  Droplets, 
  Battery, 
  Moon, 
  CheckCircle2, 
  PlayCircle, 
  ShieldCheck, 
  ChevronDown,
  ChevronUp,
  Clock,
  Smartphone
} from 'lucide-react';

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center justify-center gap-2 text-xl font-bold font-display mt-4">
      <div className="bg-black/50 px-3 py-2 rounded-lg border border-[#FF6B00]/30 min-w-[60px] text-center">
        {String(timeLeft.hours).padStart(2, '0')}
      </div>
      <span className="text-[#FF6B00]">:</span>
      <div className="bg-black/50 px-3 py-2 rounded-lg border border-[#FF6B00]/30 min-w-[60px] text-center">
        {String(timeLeft.minutes).padStart(2, '0')}
      </div>
      <span className="text-[#FF6B00]">:</span>
      <div className="bg-black/50 px-3 py-2 rounded-lg border border-[#FF6B00]/30 min-w-[60px] text-center">
        {String(timeLeft.seconds).padStart(2, '0')}
      </div>
    </div>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 py-4">
      <button 
        className="flex w-full justify-between items-center text-left font-display font-semibold text-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{question}</span>
        {isOpen ? <ChevronUp className="text-[#FF6B00]" /> : <ChevronDown className="text-[#FF6B00]" />}
      </button>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-3 text-[#F8F9FA]/80"
        >
          {answer}
        </motion.div>
      )}
    </div>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#121212] text-[#F8F9FA] font-sans selection:bg-[#FF6B00] selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FF6B00] to-[#CCFF00] origin-left z-50"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-16 px-4 overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/80 via-[#121212]/60 to-[#121212] z-10" />
          <img 
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Fitness Background" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-[#FF6B00]/20 border border-[#FF6B00]/50 text-[#FF6B00] font-bold px-4 py-1.5 rounded-full text-sm tracking-wider uppercase mb-6">
              Desafio Exclusivo
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-black leading-tight tracking-tight mb-6 uppercase">
              Perca até <span className="text-gradient">4KG</span> em apenas <span className="text-gradient">7 DIAS</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#F8F9FA]/90 mb-10 max-w-3xl mx-auto leading-relaxed">
              Descubra o método comprovado que vai acelerar seu metabolismo, eliminar toxinas e reduzir medidas em tempo recorde, sem passar fome, tudo no seu ritmo com treinos de Ritbox gravados!
            </p>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ 
                boxShadow: ["0 0 0 0 rgba(255, 107, 0, 0)", "0 0 0 15px rgba(255, 107, 0, 0.3)", "0 0 0 0 rgba(255, 107, 0, 0)"]
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="btn-gradient text-white font-display font-black text-xl md:text-2xl px-8 py-5 rounded-full w-full md:w-auto uppercase tracking-wide"
            >
              QUERO MEU DESAFIO AGORA!
            </motion.button>
            
            <div className="mt-8 flex flex-col items-center">
              <span className="text-sm text-[#F8F9FA]/60 uppercase tracking-widest font-semibold">A oferta expira em:</span>
              <CountdownTimer />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 bg-[#1E1E1E]">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Você se identifica com alguma dessas <span className="text-[#FF6B00]">situações?</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Battery className="w-12 h-12 text-[#FF6B00]" />, title: "Cansaço Extremo", desc: "Acorda sem energia e passa o dia se arrastando, mesmo após dormir." },
              { icon: <Droplets className="w-12 h-12 text-[#FF6B00]" />, title: "Inchaço Constante", desc: "Sente a barriga estufada e as roupas apertadas, retendo muito líquido." },
              { icon: <Clock className="w-12 h-12 text-[#FF6B00]" />, title: "Falta de Tempo", desc: "Não consegue encaixar treinos longos ou dietas complexas na rotina." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-panel p-8 rounded-2xl text-center hover:border-[#FF6B00]/30 transition-colors"
              >
                <div className="bg-[#121212] w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 border border-white/5">
                  {item.icon}
                </div>
                <h3 className="text-xl font-display font-bold mb-3">{item.title}</h3>
                <p className="text-[#F8F9FA]/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FF6B00]/10 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border-4 border-[#1E1E1E] shadow-2xl shadow-[#FF6B00]/20">
              <img 
                src="https://i.postimg.cc/CFGTWPhs/Whats-App-Image-2026-03-06-at-16-23-30.jpg" 
                alt="App Mockup" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <div className="flex items-center gap-3 text-white">
                  <PlayCircle className="w-10 h-10 text-[#FF6B00]" />
                  <div>
                    <p className="font-bold text-lg">Treinos Gravados</p>
                    <p className="text-sm opacity-80">Assista onde e quando quiser</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 bg-[#CCFF00] text-black font-bold py-2 px-4 rounded-lg transform rotate-12 shadow-lg">
              100% Online
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              A Solução Definitiva para <span className="text-[#FF6B00]">Secar a Barriga</span>
            </h2>
            <p className="text-lg text-[#F8F9FA]/80 mb-8">
              O Desafio Detox Seca Barriga é um programa estruturado de 7 dias que combina um plano alimentar desintoxicante com treinos de Ritbox intensos e curtos, projetados para queimar gordura mesmo em repouso.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "Plano Alimentar Detox de 7 Dias",
                "Treinos de Ritbox Gravados (Acesso Imediato)",
                "Exercícios curtos de alta intensidade",
                "Receitas práticas e baratas",
                "Flexibilidade total de horários"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-[#00FA9A] w-6 h-6 shrink-0" />
                  <span className="font-medium text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-[#1E1E1E]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">O que você vai <span className="text-[#FF6B00]">conquistar</span></h2>
            <p className="text-xl text-[#F8F9FA]/70">Benefícios reais em apenas uma semana</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Flame />, title: "Perda Acelerada", desc: "Elimine até 4kg de forma saudável e rápida." },
              { icon: <Droplets />, title: "Desintoxicação", desc: "Limpe seu organismo e sinta-se mais leve." },
              { icon: <Zap />, title: "Mais Energia", desc: "Recupere sua vitalidade para o dia a dia." },
              { icon: <Smartphone />, title: "Flexibilidade", desc: "Treinos gravados para fazer no seu tempo." },
              { icon: <Moon />, title: "Melhor Sono", desc: "Noites mais tranquilas e reparadoras." },
              { icon: <CheckCircle2 />, title: "Fácil de Seguir", desc: "Plano descomplicado com receitas deliciosas." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#121212] p-6 rounded-2xl border border-white/5 hover:border-[#FF6B00]/50 transition-all group"
              >
                <div className="w-12 h-12 bg-[#FF6B00]/10 rounded-xl flex items-center justify-center text-[#FF6B00] mb-4 group-hover:bg-[#FF6B00] group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-display font-bold mb-2">{item.title}</h3>
                <p className="text-[#F8F9FA]/70 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformations Section */}
      <section className="py-20 px-4 bg-[#121212] overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Veja a <span className="text-[#FF6B00]">transformação</span> de quem já testou
            </h2>
            <p className="text-xl text-[#F8F9FA]/70">Resultados reais de pessoas como você</p>
          </div>

          <div className="relative w-full">
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 px-4 md:px-0 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {[
                {
                  img: "https://i.postimg.cc/y1WqkVhX/Whats-App-Image-2026-03-11-at-11-23-24-3.jpg",
                  name: "Aluna do Desafio",
                  result: "-3.5kg",
                  text: "Nunca achei que conseguiria secar tanto em tão pouco tempo!"
                },
                {
                  img: "https://i.postimg.cc/xfqrc0G3/Whats-App-Image-2026-03-11-at-11-23-24-2.jpg",
                  name: "Aluna do Desafio",
                  result: "-4.1kg",
                  text: "O inchaço sumiu completamente. Roupas que não serviam voltaram a fechar."
                },
                {
                  img: "https://i.postimg.cc/tq70YXdz/Whats-App-Image-2026-03-11-at-11-23-24.jpg",
                  name: "Aluna do Desafio",
                  result: "-2.8kg",
                  text: "Treinos rápidos e um cardápio super fácil de seguir. Amei!"
                },
                {
                  img: "https://i.postimg.cc/54jc6x5g/Whats-App-Image-2026-03-11-at-11-23-23-2.jpg",
                  name: "Aluna do Desafio",
                  result: "-3.9kg",
                  text: "Minha barriga diminuiu muito, e minha energia está lá em cima."
                },
                {
                  img: "https://i.postimg.cc/BStWXq5H/Whats-App-Image-2026-03-11-at-11-23-23.jpg",
                  name: "Aluna do Desafio",
                  result: "-4.5kg",
                  text: "O melhor investimento que fiz por mim mesma. Recomendo a todas!"
                }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="snap-center shrink-0 w-[85vw] md:w-[350px] bg-[#1E1E1E] rounded-2xl overflow-hidden border border-white/10 shadow-xl flex flex-col"
                >
                  <div className="w-full h-[350px] md:h-[400px] relative">
                    <img 
                      src={item.img} 
                      alt={`Transformação ${idx + 1}`} 
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-[#CCFF00] text-black font-bold py-1 px-3 rounded-full text-sm shadow-lg">
                      {item.result}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <p className="text-[#F8F9FA]/90 italic mb-4">"{item.text}"</p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#FF6B00]/20 flex items-center justify-center text-[#FF6B00]">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-sm text-[#F8F9FA]">{item.name}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Gradient fades for the edges to indicate scrollability */}
            <div className="absolute top-0 bottom-8 left-0 w-8 md:w-12 bg-gradient-to-r from-[#121212] to-transparent pointer-events-none" />
            <div className="absolute top-0 bottom-8 right-0 w-8 md:w-12 bg-gradient-to-l from-[#121212] to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="py-24 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="neon-border bg-[#1E1E1E] rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-[#FF6B00] text-white font-bold py-1 px-10 transform translate-x-[30%] translate-y-[50%] rotate-45">
              OFERTA ESPECIAL
            </div>
            
            <h2 className="text-3xl md:text-5xl font-display font-black mb-4 uppercase">
              Comece sua transformação <span className="text-[#FF6B00]">hoje</span>
            </h2>
            <p className="text-xl text-[#F8F9FA]/80 mb-8">Acesso completo ao Desafio + Todos os Bônus Exclusivos</p>
            
            <div className="mb-8">
              <p className="text-gray-400 line-through text-2xl mb-2">De R$ 97,00</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl font-bold text-[#FF6B00]">Por apenas</span>
                <span className="text-6xl md:text-8xl font-display font-black text-[#FF6B00]">R$ 29<span className="text-4xl">,00</span></span>
              </div>
              <p className="text-[#00FA9A] font-semibold mt-2">Pagamento único. Sem mensalidades.</p>
            </div>

            <div className="space-y-4 text-left max-w-md mx-auto mb-10">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#FFD700] w-5 h-5" />
                <span>Plano Detox 7 Dias Completo</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#FFD700] w-5 h-5" />
                <span>Treinos de Ritbox Gravados</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#FFD700] w-5 h-5" />
                <span>BÔNUS: E-book Receitas Detox</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#FFD700] w-5 h-5" />
                <span>BÔNUS: Grupo VIP de Suporte</span>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-gradient text-white font-display font-black text-xl md:text-2xl px-8 py-5 rounded-full w-full uppercase tracking-wide shadow-[0_0_30px_rgba(255,107,0,0.5)]"
            >
              QUERO ME INSCREVER AGORA!
            </motion.button>
            
            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-400">
              <ShieldCheck className="w-5 h-5 text-[#00FA9A]" />
              <span>Compra 100% Segura e Criptografada</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 px-4 bg-[#1E1E1E]">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 bg-[#121212] p-8 rounded-3xl border border-[#FFD700]/30">
          <div className="w-32 h-32 shrink-0 bg-gradient-to-br from-[#FFD700] to-[#FF8C00] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(255,215,0,0.3)]">
            <ShieldCheck className="w-16 h-16 text-[#121212]" />
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-display font-bold mb-3 text-[#FFD700]">Garantia Incondicional de 7 Dias</h3>
            <p className="text-[#F8F9FA]/80 leading-relaxed">
              O risco é todo nosso! Se você entrar no Desafio, seguir o plano e não ver resultados, ou simplesmente não gostar do conteúdo, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-12 text-center">Perguntas <span className="text-[#FF6B00]">Frequentes</span></h2>
          
          <div className="space-y-2">
            <FAQItem 
              question="É seguro fazer o detox?" 
              answer="Sim, nosso plano é baseado em alimentos naturais, frutas, legumes e proteínas magras. Não envolve jejuns extremos ou dietas malucas." 
            />
            <FAQItem 
              question="Vou passar fome?" 
              answer="Não! O plano inclui refeições nutritivas e lanches estratégicos para manter você saciada e com energia durante todo o dia." 
            />
            <FAQItem 
              question="Preciso de equipamentos especiais para os treinos?" 
              answer="Não. Todos os treinos de Ritbox utilizam apenas o peso do seu próprio corpo e podem ser feitos na sala da sua casa." 
            />
            <FAQItem 
              question="Como acesso os treinos gravados?" 
              answer="Assim que o pagamento for confirmado, você receberá um e-mail com seu login e senha para acessar nossa plataforma exclusiva, onde todos os vídeos e materiais em PDF estarão disponíveis." 
            />
            <FAQItem 
              question="Posso fazer se tiver alguma condição de saúde?" 
              answer="Se você tem alguma condição médica pré-existente, recomendamos sempre consultar seu médico antes de iniciar qualquer mudança na dieta ou rotina de exercícios." 
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-to-b from-[#121212] to-[#1E1E1E] text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-display font-black mb-6 uppercase">
            Sua jornada começa <span className="text-[#FF6B00]">agora</span>
          </h2>
          <p className="text-xl text-[#F8F9FA]/80 mb-10">
            Não deixe para amanhã o corpo que você pode começar a construir hoje. Junte-se a centenas de pessoas que já transformaram suas vidas.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-gradient text-white font-display font-black text-xl md:text-2xl px-10 py-6 rounded-full w-full md:w-auto uppercase tracking-wide shadow-[0_0_30px_rgba(255,107,0,0.5)]"
          >
            SIM, EU QUERO PERDER 4KG EM 7 DIAS!
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-500 border-t border-white/10">
        <p>© 2026 Desafio Detox Seca Barriga. Todos os direitos reservados.</p>
        <p className="mt-2 text-xs max-w-2xl mx-auto">
          Os resultados podem variar de pessoa para pessoa. Este produto não substitui o parecer profissional. Sempre consulte um médico para tratar de assuntos relativos à saúde.
        </p>
      </footer>
    </div>
  );
}
