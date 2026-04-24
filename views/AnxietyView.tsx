
import React from 'react';
import { GlassCard } from '../components/GlassCard.tsx';
import { SPECIAL_TECHNIQUES } from '../constants.tsx';
import { ChevronLeft, Brain, CheckCircle2, Zap, HeartPulse } from 'lucide-react';

interface AnxietyViewProps {
  onBack: () => void;
}

export const AnxietyView: React.FC<AnxietyViewProps> = ({ onBack }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-20">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 -ml-2 text-black hover:bg-gray-100 rounded-xl transition-all">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-extrabold tracking-tight text-black">Mente & Ansiedade</h1>
      </header>

      <section className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-[32px] text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider">
            <Brain size={12} /> Performance Psicológica
          </div>
          <h2 className="text-3xl font-bold leading-tight">Domine sua Mente, Domine o Quarto</h2>
          <p className="text-blue-50 text-sm leading-relaxed opacity-90 max-w-[280px]">
            A ansiedade de performance é a maior inimiga da ereção e do controle. Aprenda a reprogramar seu foco.
          </p>
        </div>
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      </section>

      <div className="space-y-6">
        <div className="px-2">
          <h3 className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Técnicas de Controle Imediato</h3>
        </div>
        
        {SPECIAL_TECHNIQUES.map((tech, index) => (
          <GlassCard key={index} className="p-6 border-none shadow-sm bg-white rounded-2xl space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                {index === 0 ? <Zap size={20} /> : <HeartPulse size={20} />}
              </div>
              <div>
                <h3 className="text-lg font-bold text-black tracking-tight">{tech.title}</h3>
                <p className="text-xs text-gray-400 font-medium">{tech.description}</p>
              </div>
            </div>
            
            <div className="space-y-3 pt-2">
              {tech.how.map((step, sIdx) => (
                <div key={sIdx} className="flex gap-3 text-sm text-gray-600 leading-relaxed bg-gray-50/50 p-3 rounded-xl border border-gray-100">
                  <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">
                    {sIdx + 1}
                  </span>
                  {step}
                </div>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-6 border-none shadow-sm bg-white rounded-2xl space-y-4">
        <h3 className="text-lg font-bold text-black tracking-tight flex items-center gap-2">
          <Brain className="text-blue-600" size={20} /> Otimização Mental
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          Antes de qualquer relação, foque na sua respiração por 2 minutos. Respire pelo nariz (4 segundos), segure (2 segundos) e solte pela boca (6 segundos). Isso sinaliza ao seu sistema nervoso que você está seguro, diminuindo o cortisol e facilitando a vasodilatação.
        </p>
      </GlassCard>
    </div>
  );
};
