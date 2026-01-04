
import React, { useState } from 'react';
import { MOODS } from './constants';
import ChatInterface from './components/ChatInterface';
import BreathingExercise from './components/BreathingExercise';
import FlowEngine from './components/FlowEngine';
import { EmotionAnalysis } from './types';

const App: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [currentAnalysis, setCurrentAnalysis] = useState<EmotionAnalysis | null>(null);

  return (
    <div className="min-h-screen max-w-5xl mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-10">
        <div className="inline-block p-1 px-4 mb-4 bg-white/50 rounded-full text-xs font-bold text-slate-400 uppercase tracking-widest border border-white/40 shadow-sm">
          KAIN AI Companion
        </div>
        <h1 className="text-5xl font-bold text-slate-800 mb-2 tracking-tight">Focus & Empathy</h1>
        <p className="text-slate-600 font-medium">Your empathetic sanctuary for stressful times.</p>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar: Mood & Exercises */}
        <div className="lg:col-span-3 space-y-8">
          {/* Mood Selector */}
          <section className="glass-panel p-6 rounded-3xl shadow-sm border border-white/50">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 px-1">How are you?</h2>
            <div className="grid grid-cols-3 gap-3">
              {MOODS.map((m) => (
                <button
                  key={m.label}
                  onClick={() => setSelectedMood(m.label)}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl transition-all ${
                    selectedMood === m.label 
                      ? `${m.color} ring-2 ring-white scale-105 shadow-md` 
                      : 'bg-white/50 text-slate-500 hover:bg-white hover:text-slate-700'
                  }`}
                >
                  <span className="text-2xl mb-1">{m.icon}</span>
                  <span className="text-[10px] font-bold uppercase">{m.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Quick Relief */}
          <section className="space-y-4">
             <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider px-2">Relief Tools</h2>
             <BreathingExercise />
             
             <div className="glass-panel p-5 rounded-3xl border border-white/50 text-center">
                <p className="text-xs text-slate-500 mb-3 font-bold uppercase tracking-wider">Deep Focus</p>
                <button className="w-full py-2.5 bg-indigo-100 text-indigo-700 rounded-xl hover:bg-indigo-200 transition-colors font-bold text-xs uppercase tracking-tight">
                  Start 5-min Focus
                </button>
             </div>
          </section>
        </div>

        {/* Center: Chat Interface */}
        <div className="lg:col-span-6">
          <ChatInterface 
            initialMood={selectedMood || undefined} 
            onAnalysisUpdate={setCurrentAnalysis}
          />
          
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            {["I'm worried about exams", "Work is overwhelming", "Help me relax"].map(p => (
              <button key={p} className="px-4 py-2 bg-white/40 backdrop-blur-sm rounded-full text-[11px] font-bold text-slate-500 hover:bg-white transition-all border border-white/30 shadow-sm uppercase tracking-tight">
                "{p}"
              </button>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Flow Engine */}
        <div className="lg:col-span-3">
          <FlowEngine 
            currentAnalysis={currentAnalysis} 
            selectedMood={selectedMood} 
          />
          
          <div className="mt-8 p-6 glass-panel rounded-3xl border border-white/50">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Quick Tip</h3>
            <p className="text-sm text-slate-600 italic leading-relaxed">
              "When you feel overwhelmed, try to break your giant wall of worry into tiny, individual bricks. You only need to move one brick at a time."
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-16 pb-12 text-center text-slate-400 text-[10px] font-bold uppercase tracking-widest">
        <p>© 2024 KAIN. Built with empathy for learners everywhere.</p>
        <p className="mt-1 opacity-50">Crisis support: Please contact local emergency services if you are in immediate danger.</p>
      </footer>
    </div>
  );
};

export default App;
