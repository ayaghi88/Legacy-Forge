
import React, { useState } from 'react';
import Questionnaire from './components/Questionnaire';
import Dashboard from './components/Dashboard';
import { UserProfile, Roadmap, AppState } from './types';
import { generateRoadmap } from './services/geminiService';
import { Loader2, Sparkles, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('ONBOARDING');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCompleteQuestionnaire = async (userProfile: UserProfile) => {
    setProfile(userProfile);
    setAppState('GENERATING');
    setError(null);
    
    try {
      const result = await generateRoadmap(userProfile);
      setRoadmap(result);
      setAppState('DASHBOARD');
    } catch (err) {
      console.error(err);
      setError('Failed to generate roadmap. Please check your API key and try again.');
      setAppState('ONBOARDING');
    }
  };

  const renderGenerating = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-8">
      <div className="relative">
        <Loader2 className="animate-spin text-amber-500" size={64} />
        <Sparkles className="absolute top-0 right-0 text-amber-300 animate-pulse" size={24} />
      </div>
      <div className="space-y-4 max-w-md">
        <h2 className="text-3xl font-bold gold-gradient">Forging Your Legacy...</h2>
        <p className="text-slate-400">
          Our AI strategists are analyzing your unique skills and background to architect a custom million-dollar path.
        </p>
        <div className="flex flex-col gap-2 text-sm text-slate-500">
          <p>Calculating market opportunities...</p>
          <p>Navigating legal frameworks...</p>
          <p>Building 12-month revenue model...</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen selection:bg-amber-500/30">
      {/* Navigation / Brand Header */}
      {appState !== 'DASHBOARD' && (
        <nav className="p-6 flex justify-between items-center border-b border-slate-900 bg-slate-950/50 backdrop-blur sticky top-0 z-50">
          <div className="flex items-center gap-2">
            <div className="bg-amber-500 p-1.5 rounded-lg shadow-lg shadow-amber-500/20">
              <ShieldCheck className="text-black" size={24} />
            </div>
            <span className="font-black text-xl tracking-tighter uppercase italic">LegacyForge</span>
          </div>
          <div className="hidden md:block text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">
            Felon Friendly • High Performance • Elite Strategy
          </div>
        </nav>
      )}

      {error && (
        <div className="max-w-2xl mx-auto mt-4 bg-red-950/20 border border-red-900 text-red-400 p-4 rounded-lg flex items-center gap-3">
          <span className="font-bold">Error:</span> {error}
        </div>
      )}

      <main>
        {appState === 'ONBOARDING' && (
          <Questionnaire onComplete={handleCompleteQuestionnaire} />
        )}
        
        {appState === 'GENERATING' && renderGenerating()}
        
        {appState === 'DASHBOARD' && roadmap && profile && (
          <Dashboard roadmap={roadmap} userName={profile.name} />
        )}
      </main>
    </div>
  );
};

export default App;
