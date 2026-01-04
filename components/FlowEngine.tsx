
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { FlowSuggestion, EmotionAnalysis } from '../types';

interface FlowEngineProps {
  currentAnalysis: EmotionAnalysis | null;
  selectedMood: string | null;
}

const FlowEngine: React.FC<FlowEngineProps> = ({ currentAnalysis, selectedMood }) => {
  const [tasks, setTasks] = useState('');
  const [suggestion, setSuggestion] = useState<FlowSuggestion | null>(null);
  const [loading, setLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handlePlan = async () => {
    setLoading(true);
    const moodInfo = currentAnalysis 
      ? `${currentAnalysis.summary} (Energy: ${currentAnalysis.energy}, Valence: ${currentAnalysis.valence})`
      : selectedMood || 'Neutral';
    
    const result = await geminiService.getFlowSuggestions(moodInfo, tasks);
    setSuggestion(result);
    setLoading(false);
  };

  return (
    <div className="glass-panel rounded-3xl overflow-hidden border border-white/50 shadow-sm transition-all duration-300">
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-5 flex items-center justify-between hover:bg-white/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="m5 9 7-7 7 7"/><path d="m5 15 7 7 7-7"/></svg>
          </div>
          <span className="font-semibold text-slate-700">KAIN Flow Engine</span>
        </div>
        <svg className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </button>

      {isExpanded && (
        <div className="p-5 pt-0 space-y-4 animate-in slide-in-from-top-2 duration-300">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">What's on your plate?</label>
            <textarea
              value={tasks}
              onChange={(e) => setTasks(e.target.value)}
              placeholder="e.g. Study for finals, laundry, gym, finish project..."
              className="w-full p-3 rounded-2xl border-none bg-white/50 shadow-inner text-sm focus:ring-2 focus:ring-purple-200 outline-none min-h-[80px] resize-none"
            />
          </div>

          <button
            onClick={handlePlan}
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-2xl font-semibold shadow-md hover:shadow-lg active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                Personalize My Flow
              </>
            )}
          </button>

          {suggestion && (
            <div className="space-y-3 mt-4 animate-in fade-in zoom-in-95 duration-500">
              <div className="bg-white/60 p-4 rounded-2xl border border-white/50">
                <p className="text-xs text-purple-600 font-bold mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span> WHY THIS WORKS
                </p>
                <p className="text-sm text-slate-600 leading-relaxed italic">"{suggestion.why}"</p>
              </div>

              <div className="grid gap-3">
                <SuggestionCard 
                  title="Main Focus" 
                  content={suggestion.main_task} 
                  icon="🎯" 
                  color="border-l-blue-400"
                />
                <SuggestionCard 
                  title="Quick Win" 
                  content={suggestion.micro_task} 
                  icon="⚡" 
                  color="border-l-amber-400"
                />
                <SuggestionCard 
                  title="Mood Care" 
                  content={suggestion.mood_fix} 
                  icon="🌿" 
                  color="border-l-emerald-400"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const SuggestionCard: React.FC<{ title: string, content: string, icon: string, color: string }> = ({ title, content, icon, color }) => (
  <div className={`bg-white/80 p-4 rounded-2xl shadow-sm border-l-4 ${color} flex gap-3 items-start`}>
    <span className="text-xl leading-none mt-0.5">{icon}</span>
    <div>
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-0.5">{title}</h4>
      <p className="text-sm text-slate-800 font-medium">{content}</p>
    </div>
  </div>
);

export default FlowEngine;
