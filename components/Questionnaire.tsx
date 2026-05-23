
import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface Props {
  onComplete: (profile: UserProfile) => void;
}

const Questionnaire: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    interests: [],
    talents: [],
    strengths: [],
    weaknesses: [],
    currentSituation: '',
    goals: 'Reach $1,000,000 in 1 year',
    backgroundConsiderations: ''
  });

  // Local string states to handle raw user input without fighting the "join/trim" logic
  const [localStrings, setLocalStrings] = useState({
    interests: '',
    talents: '',
    strengths: '',
    weaknesses: ''
  });

  const nextStep = () => {
    // Before moving forward, sync the local strings into the profile array
    const updatedProfile = {
      ...profile,
      interests: localStrings.interests.split(',').map(s => s.trim()).filter(s => s !== ''),
      talents: localStrings.talents.split(',').map(s => s.trim()).filter(s => s !== ''),
      strengths: localStrings.strengths.split(',').map(s => s.trim()).filter(s => s !== ''),
      weaknesses: localStrings.weaknesses.split(',').map(s => s.trim()).filter(s => s !== ''),
    };
    setProfile(updatedProfile);
    setStep(s => s + 1);
  };

  const prevStep = () => setStep(s => s - 1);

  const handleInput = (field: keyof UserProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleLocalStringChange = (field: keyof typeof localStrings, value: string) => {
    setLocalStrings(prev => ({ ...prev, [field]: value }));
  };

  const handleFinalSubmit = () => {
    // Final sync before sending to completion handler
    const finalProfile = {
      ...profile,
      interests: localStrings.interests.split(',').map(s => s.trim()).filter(s => s !== ''),
      talents: localStrings.talents.split(',').map(s => s.trim()).filter(s => s !== ''),
      strengths: localStrings.strengths.split(',').map(s => s.trim()).filter(s => s !== ''),
      weaknesses: localStrings.weaknesses.split(',').map(s => s.trim()).filter(s => s !== ''),
    };
    onComplete(finalProfile);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div key="step-1" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-bold">Welcome to LegacyForge.</h2>
            <p className="text-slate-400">First, what's your name and your primary mission?</p>
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none text-white"
                placeholder="John Doe"
                value={profile.name}
                onChange={(e) => handleInput('name', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Current Situation</label>
              <textarea
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none h-32 text-white"
                placeholder="Where are you starting from today? (e.g., unemployed, working a trade, just released, etc.)"
                value={profile.currentSituation}
                onChange={(e) => handleInput('currentSituation', e.target.value)}
              />
            </div>
            <button 
              onClick={nextStep} 
              disabled={!profile.name.trim()}
              className="w-full bg-amber-500 hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold py-3 rounded-lg transition-all"
            >
              Continue
            </button>
          </div>
        );
      case 2:
        return (
          <div key="step-2" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-bold">Your Toolkit</h2>
            <p className="text-slate-400">Separate items with commas. Spaces are allowed!</p>
            <div>
              <label className="block text-sm font-medium mb-2">Interests & Passions</label>
              <input
                type="text"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none text-white"
                placeholder="Coding, Cooking, Sales, Cars..."
                value={localStrings.interests}
                onChange={(e) => handleLocalStringChange('interests', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Hard Skills & Talents</label>
              <input
                type="text"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none text-white"
                placeholder="Woodworking, Photoshop, Persuasion..."
                value={localStrings.talents}
                onChange={(e) => handleLocalStringChange('talents', e.target.value)}
              />
            </div>
            <div className="flex gap-4">
              <button onClick={prevStep} className="w-1/3 bg-slate-800 hover:bg-slate-700 py-3 rounded-lg">Back</button>
              <button onClick={nextStep} className="w-2/3 bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg">Continue</button>
            </div>
          </div>
        );
      case 3:
        return (
          <div key="step-3" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-bold">Real Talk</h2>
            <p className="text-slate-400">Self-awareness is the first step to a million dollars.</p>
            <div>
              <label className="block text-sm font-medium mb-2">Internal Strengths</label>
              <input
                type="text"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none text-white"
                placeholder="Resilience, Discipline, Early Riser..."
                value={localStrings.strengths}
                onChange={(e) => handleLocalStringChange('strengths', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Current Weaknesses</label>
              <input
                type="text"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none text-white"
                placeholder="Impatience, No Capital, Tech Illiterate..."
                value={localStrings.weaknesses}
                onChange={(e) => handleLocalStringChange('weaknesses', e.target.value)}
              />
            </div>
            <div className="flex gap-4">
              <button onClick={prevStep} className="w-1/3 bg-slate-800 hover:bg-slate-700 py-3 rounded-lg">Back</button>
              <button onClick={nextStep} className="w-2/3 bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg">Continue</button>
            </div>
          </div>
        );
      case 4:
        return (
          <div key="step-4" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-bold">The Barriers</h2>
            <p className="text-slate-400">We specialize in "Felon Friendly" roadmaps. Be honest about any legal restrictions or background concerns so we can strategize around them.</p>
            <div>
              <label className="block text-sm font-medium mb-2">Background Considerations</label>
              <textarea
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 outline-none h-32 text-white"
                placeholder="E.g., I have a record, I cannot travel out of state, I need a business I can run from home, etc."
                value={profile.backgroundConsiderations}
                onChange={(e) => handleInput('backgroundConsiderations', e.target.value)}
              />
            </div>
            <div className="bg-amber-950/30 border border-amber-900/50 p-4 rounded-lg text-sm text-amber-200">
              <p><strong>Disclaimer:</strong> This app provides strategy based on AI modeling. Results are NOT guaranteed and depend entirely on your execution, hustle, and market conditions. This is not legal or financial advice.</p>
            </div>
            <div className="flex gap-4">
              <button onClick={prevStep} className="w-1/3 bg-slate-800 hover:bg-slate-700 py-3 rounded-lg">Back</button>
              <button 
                onClick={handleFinalSubmit} 
                className="w-2/3 bg-green-500 hover:bg-green-600 text-black font-bold py-3 rounded-lg shadow-lg shadow-green-500/20"
              >
                Generate My Roadmap
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <div className="mb-8 flex justify-between items-center">
        <div className="flex gap-2">
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`h-2 w-12 rounded-full transition-colors duration-300 ${s <= step ? 'bg-amber-500' : 'bg-slate-800'}`} />
          ))}
        </div>
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Step {step} of 4</span>
      </div>
      {renderStep()}
    </div>
  );
};

export default Questionnaire;
