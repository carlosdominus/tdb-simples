
import React from 'react';
import { Button } from '../components/Button.tsx';
import { GlassCard } from '../components/GlassCard.tsx';
import { KEGEL_EXERCISES } from '../constants.tsx';
import { ChevronLeft, CheckCircle2, Timer, Activity } from 'lucide-react';

interface KegelsViewProps {
  onBack: () => void;
}

export const KegelsView: React.FC<KegelsViewProps> = ({ onBack }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-20">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 -ml-2 text-black hover:bg-gray-100 rounded-xl transition-all">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-extrabold tracking-tight text-black">Treino de Kegel</h1>
      </header>

      <section className="bg-gradient-to-br from-red-500 to-red-700 p-8 rounded-[32px] text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider">
            <Activity size={12} /> Foco: Controle & Força
          </div>
          <h2 className="text-3xl font-bold leading-tight">Potencialize sua Ereção e Controle</h2>
          <p className="text-red-50 text-sm leading-relaxed opacity-90 max-w-[280px]">
            Os exercícios de Kegel fortalecem o músculo PC, essencial para manter a rigidez e retardar o gozo.
          </p>
        </div>
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      </section>

      <div className="space-y-6">
        {KEGEL_EXERCISES.map((ex, index) => (
          <GlassCard key={index} className="p-6 border-none shadow-sm bg-white rounded-2xl space-y-4">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-bold text-black tracking-tight">{ex.title}</h3>
              <div className="w-8 h-8 bg-red-50 text-[#E63946] rounded-lg flex items-center justify-center font-bold text-sm">
                {index + 1}
              </div>
            </div>
            
            <ul className="space-y-3">
              {ex.how.map((step, sIdx) => (
                <li key={sIdx} className="flex gap-3 text-sm text-gray-600 leading-relaxed">
                  <CheckCircle2 size={16} className="text-[#E63946] shrink-0 mt-0.5" />
                  {step}
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-gray-50 flex items-center gap-3">
              <Timer size={18} className="text-gray-400" />
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Frequência: {ex.frequency}</span>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="p-6 bg-gray-50 rounded-2xl space-y-3">
        <h3 className="font-bold text-black text-sm uppercase tracking-wider">Dica Pro</h3>
        <p className="text-xs text-gray-500 leading-relaxed">
          Não prenda a respiração enquanto faz as contrações. Tente manter o resto do corpo (pernas e abdômen) relaxado para isolar o músculo pélvico.
        </p>
      </div>
    </div>
  );
};
