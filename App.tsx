
import React, { useState, useEffect, useLayoutEffect } from 'react';
import { View, AppState, Tonic, ProblemType } from './types.ts';
import { MOCK_USER, INITIAL_MODULES, TONICS, PROBLEM_TO_TONIC } from './constants.tsx';
import { DashboardView } from './views/DashboardView.tsx';
import { TonicDetailView } from './views/TonicDetailView.tsx';
import { CatalogView } from './views/CatalogView.tsx';
import { BonusesView } from './views/BonusesView.tsx';
import { KegelsView } from './views/KegelsView.tsx';
import { AnxietyView } from './views/AnxietyView.tsx';
import { Logo } from './components/Logo.tsx';
import { ProblemDetailView } from './views/ProblemDetailView.tsx';
import { Home, Beaker, Gift } from 'lucide-react';

const STORAGE_KEY = 'protocolo_forca_natural_v2_simple';

const VIEW_TO_HASH: Record<View, string> = {
  [View.DASHBOARD]: 'dashboard',
  [View.CATALOG]: 'catalogo',
  [View.TONIC_DETAIL]: 'tonico',
  [View.PROBLEM_DETAIL]: 'problema',
  [View.BONUSES]: 'bonus',
  [View.KEGELS]: 'kegels',
  [View.ANSIEDADE]: 'ansiedade'
};

const HASH_TO_VIEW: Record<string, View> = Object.entries(VIEW_TO_HASH).reduce(
  (acc, [view, hash]) => ({ ...acc, [hash]: view as View }),
  {}
);

const loadState = (): AppState => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Erro ao ler localStorage", e);
    }
  }
  return {
    user: MOCK_USER,
    modules: INITIAL_MODULES,
    checklist: {},
    isLoggedIn: true,
    hasSeenWelcomeVideo: true
  };
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(loadState());
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [previousView, setPreviousView] = useState<View>(View.DASHBOARD);
  const [activeTonicId, setActiveTonicId] = useState<string | null>(null);
  const [activeProblemId, setActiveProblemId] = useState<ProblemType | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Erro ao salvar no localStorage", e);
    }
  }, [state]);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [currentView, activeTonicId, activeProblemId]);

  const navigateTo = (view: View, id?: string) => {
    setPreviousView(currentView);
    let hash = VIEW_TO_HASH[view];
    if (view === View.TONIC_DETAIL && id) {
      hash = `${hash}/${id}`;
    }
    if (view === View.PROBLEM_DETAIL && id) {
      hash = `${hash}/${id}`;
    }
    window.location.hash = hash;
  };

  useEffect(() => {
    const handleHashChange = () => {
      const fullHash = window.location.hash.replace('#', '');
      const [hashBase, id] = fullHash.split('/');
      const targetView = HASH_TO_VIEW[hashBase];

      if (targetView) {
        setCurrentView(targetView);
        if (targetView === View.TONIC_DETAIL && id) setActiveTonicId(id);
        if (targetView === View.PROBLEM_DETAIL && id) setActiveProblemId(id as ProblemType);
      } else {
        setCurrentView(View.DASHBOARD);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleTonicToggle = (date: string, type: 'main' | 'complementary', tonicId?: string) => {
    setState(prev => {
      const current = prev.checklist[date] || { date, mainTonic: false, complementary: [] };
      let updated = { ...current };

      if (type === 'main') {
        updated.mainTonic = !updated.mainTonic;
      } else if (type === 'complementary' && tonicId) {
        updated.complementary = updated.complementary.includes(tonicId)
          ? updated.complementary.filter(id => id !== tonicId)
          : [...updated.complementary, tonicId];
      }

      // Track globally completed IDs for intelligent recommendations
      const profile = prev.user?.profile || {};
      const completedIds = profile.completedTonicIds || [];
      const idToTrack = type === 'main' ? (PROBLEM_TO_TONIC[profile.mainProblem as ProblemType]) : tonicId;
      
      let nextCompletedIds = [...completedIds];
      if (idToTrack && !completedIds.includes(idToTrack)) {
        nextCompletedIds.push(idToTrack);
      }

      return { 
        ...prev, 
        checklist: { ...prev.checklist, [date]: updated },
        user: prev.user ? { ...prev.user, profile: { ...profile, completedTonicIds: nextCompletedIds } } : null
      };
    });
  };

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD: return <DashboardView state={state} onNavigate={navigateTo} onTonicNavigate={(id) => navigateTo(View.TONIC_DETAIL, id)} onTonicToggle={handleTonicToggle} />;
      case View.CATALOG: return <CatalogView onBack={() => navigateTo(View.DASHBOARD)} onTonicNavigate={(id) => navigateTo(View.TONIC_DETAIL, id)} onNavigate={navigateTo} mainProblem={state.user?.profile?.mainProblem as ProblemType || 'broxada'} />;
      case View.TONIC_DETAIL: {
        const tonic = TONICS[activeTonicId || ''] || TONICS['shake-vasodilatador'];
        const isMain = activeTonicId === (PROBLEM_TO_TONIC[state.user?.profile?.mainProblem as ProblemType]);
        const today = new Date().toISOString().split('T')[0];
        const isDone = isMain ? (state.checklist[today]?.mainTonic || false) : (state.checklist[today]?.complementary?.includes(activeTonicId || '') || false);
        
        const handleBack = () => {
          if ((previousView as string) === (View.TONIC_DETAIL as string) || (previousView as string) === (currentView as string)) {
            navigateTo(View.CATALOG);
          } else {
            navigateTo(previousView);
          }
        };
        
        return <TonicDetailView tonic={tonic} isMain={isMain} onBack={handleBack} onNavigate={navigateTo} onMarkDone={(id) => handleTonicToggle(today, isMain ? 'main' : 'complementary', id)} isDone={isDone} />;
      }
      case View.PROBLEM_DETAIL: {
        return <ProblemDetailView type={activeProblemId || 'broxada'} onBack={() => navigateTo(View.DASHBOARD)} onNavigate={navigateTo} onTonicNavigate={(id) => navigateTo(View.TONIC_DETAIL, id)} />;
      }
      case View.BONUSES: return <BonusesView onBack={() => navigateTo(View.DASHBOARD)} onNavigate={navigateTo} />;
      case View.KEGELS: return <KegelsView onBack={() => navigateTo(View.BONUSES)} />;
      case View.ANSIEDADE: return <AnxietyView onBack={() => navigateTo(View.BONUSES)} />;
      default: return <DashboardView state={state} onNavigate={navigateTo} onTonicNavigate={(id) => navigateTo(View.TONIC_DETAIL, id)} onTonicToggle={handleTonicToggle} />;
    }
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0 bg-[#F8F9FA] overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 glass z-50 px-6 py-2.5 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo(View.DASHBOARD)}>
            <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center text-white">
              <Logo size={20} />
            </div>
            <span className="font-extrabold text-base tracking-tight text-black">PROTOCOL <span className="text-[#E63946] font-medium">ELITE</span></span>
          </div>
        </div>
        <div className="w-10 h-10 gradient-primary text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
          {state.user?.name?.charAt(0).toUpperCase()}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-20 pb-20 md:pt-24">
        {renderView()}
      </main>

      <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center py-2.5 px-8 glass-dark border border-white/10 rounded-2xl shadow-2xl gap-10">
        <NavButton active={currentView === View.DASHBOARD} icon={<Home size={22} />} label="Início" onClick={() => navigateTo(View.DASHBOARD)} />
        <NavButton active={currentView === View.CATALOG} icon={<Beaker size={22} />} label="Receitas" onClick={() => navigateTo(View.CATALOG)} />
        <NavButton active={currentView === View.BONUSES || currentView === View.KEGELS || currentView === View.ANSIEDADE} icon={<Gift size={22} />} label="Bônus" onClick={() => navigateTo(View.BONUSES)} />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; icon: React.ReactNode; label: string; onClick: () => void }> = ({ active, icon, label, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-[#E63946] scale-105' : 'text-gray-400'}`}>
    {icon}
    <span className="text-[10px] font-bold tracking-tight">{label}</span>
  </button>
);

export default App;
