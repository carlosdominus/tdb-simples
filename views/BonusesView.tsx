
import React from 'react';
import { View } from '../types.ts';
import { GlassCard } from '../components/GlassCard.tsx';
import { BONUSES_DATA } from '../constants.tsx';
import { ChevronRight, Gift, Activity, Brain, Flame } from 'lucide-react';

interface BonusesViewProps {
  onBack: () => void;
  onNavigate: (view: View) => void;
}

export const BonusesView: React.FC<BonusesViewProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-black">Seus Bônus</h1>
        <p className="text-gray-500 font-medium">Conteúdo exclusivo para membros Elite.</p>
      </header>

      <div className="space-y-6">
        {/* Core Bonus Links */}
        <div className="grid grid-cols-1 gap-4">
          <GlassCard 
            onClick={() => onNavigate(View.KEGELS)} 
            className="p-6 border-none shadow-sm bg-white hover:bg-gray-50 flex items-center gap-6 rounded-2xl group transition-all"
          >
             <div className="w-14 h-14 bg-red-50 text-[#E63946] rounded-xl flex items-center justify-center group-hover:bg-[#E63946] group-hover:text-white transition-all shadow-sm shrink-0">
                <Activity size={28} />
             </div>
             <div className="flex-1">
                <h3 className="text-lg font-bold text-black tracking-tight leading-tight">Exercícios de Kegel</h3>
                <p className="text-xs text-gray-400 font-medium mt-1">Fortaleça o assoalho pélvico e controle.</p>
             </div>
             <ChevronRight size={20} className="text-gray-300 group-hover:text-black transition-all" />
          </GlassCard>

          <GlassCard 
            onClick={() => onNavigate(View.ANSIEDADE)} 
            className="p-6 border-none shadow-sm bg-white hover:bg-gray-50 flex items-center gap-6 rounded-2xl group transition-all"
          >
             <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm shrink-0">
                <Brain size={28} />
             </div>
             <div className="flex-1">
                <h3 className="text-lg font-bold text-black tracking-tight leading-tight">Mente & Ansiedade</h3>
                <p className="text-xs text-gray-400 font-medium mt-1">Domine o fator psicológico e estresse.</p>
             </div>
             <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-600 transition-all" />
          </GlassCard>
        </div>

        {/* Dynamic Bonuses from Data */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-bold text-gray-400 tracking-wider uppercase px-2">Ebooks & Guias VIP</h3>
          {BONUSES_DATA.map((bonus) => (
            <GlassCard 
              key={bonus.id}
              className="p-5 border-none shadow-sm bg-black text-white rounded-2xl group transition-all relative overflow-hidden"
              onClick={() => {
                if (bonus.iframeUrl) {
                  window.open(bonus.iframeUrl, '_blank');
                }
              }}
            >
               <div className="relative z-10 flex items-center gap-5">
                 <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white">
                    <Flame size={24} />
                 </div>
                 <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${bonus.badgeColor}`}>
                        {bonus.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-bold tracking-tight">{bonus.title}</h3>
                    <p className="text-[11px] text-gray-400 mt-1 line-clamp-1">{bonus.description}</p>
                 </div>
                 <ChevronRight size={18} className="text-white/30" />
               </div>
               <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};
