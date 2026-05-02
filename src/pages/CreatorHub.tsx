import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, X, Shield, Map as MapIcon, User as UserIcon, CheckCircle2, ChevronRight, Terminal, Zap, BookOpen, Play } from 'lucide-react';
import { analyzeGameplay } from '../services/geminiService';
import { Rank, Role, AIReview } from '../types';

export default function CreatorHub() {
  const [activeTab, setActiveTab] = useState<'upload' | 'blog'>('upload');
  const [step, setStep] = useState(1); // 1: Upload, 2: Context, 3: Analyzing, 4: Result
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIReview | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    rank: 'Gold' as Rank,
    role: 'Duelist' as Role,
    agent: 'Jett',
    map: 'Ascent',
    isPublic: true
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      setIsUploading(false);
      setStep(2);
    }, 2000);
  };

  const startAnalysis = async () => {
    setStep(3);
    setIsAnalyzing(true);
    try {
      const parsedResult = await analyzeGameplay({
  rank: formData.rank,
  role: formData.role,
  agent: formData.agent,
  map: formData.map,
  title: formData.title,
});
      setAnalysisResult(parsedResult);
      setStep(4);
    } catch (error) {
      console.error(error);
      setStep(2);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 py-10">
      <div className="flex items-center space-x-6 border-b border-white/5 pb-1">
        <button
          onClick={() => setActiveTab('upload')}
          className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
            activeTab === 'upload' ? 'text-zyro-primary' : 'text-gray-500 hover:text-white'
          }`}
        >
          Upload Gameplay
          {activeTab === 'upload' && <motion.div layoutId="tabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-zyro-primary glow-blue" />}
        </button>
        <button
          onClick={() => setActiveTab('blog')}
          className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
            activeTab === 'blog' ? 'text-zyro-secondary' : 'text-gray-500 hover:text-white'
          }`}
        >
          Write Blog Post
          {activeTab === 'blog' && <motion.div layoutId="tabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-zyro-secondary" />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'upload' ? (
          <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
            {step === 1 && (
              <div className="max-w-2xl mx-auto py-20">
                 <label className="group relative block glass rounded-3xl border-2 border-dashed border-white/10 hover:border-zyro-primary/50 transition-all p-12 text-center cursor-pointer overflow-hidden">
                    {isUploading && (
                       <motion.div 
                         initial={{ y: '-100%' }}
                         animate={{ y: '1000%' }}
                         transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                         className="absolute inset-0 bg-gradient-to-b from-transparent via-zyro-primary/10 to-transparent h-20 w-full pointer-events-none"
                       />
                    )}
                    <input type="file" className="hidden" onChange={handleFileUpload} />
                    <div className="space-y-4 relative z-10">
                       <div className="w-16 h-16 bg-zyro-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                          <Upload className="text-zyro-primary" size={32} />
                       </div>
                       <div className="space-y-2">
                          <h3 className="text-xl font-bold uppercase">Drag and drop your clip</h3>
                          <p className="text-gray-500 text-sm">MP4 or MOV • Max 5 minutes</p>
                       </div>
                    </div>
                 </label>
              </div>
            )}

            {step === 2 && (
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div className="aspect-video glass rounded-2xl overflow-hidden border-zyro-primary/20 flex items-center justify-center text-gray-500">
                       Video Preview Placeholder
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Clip Title</label>
                       <input 
                         value={formData.title} 
                         onChange={(e) => setFormData({...formData, title: e.target.value})}
                         placeholder="e.g., Tactical 3K with Jett" 
                         className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-zyro-primary/50 outline-none transition-all"
                       />
                    </div>
                  </div>

                  <div className="space-y-8">
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center"><Shield size={14} className="mr-2" /> Rank</label>
                           <select 
                            value={formData.rank}
                            onChange={(e) => setFormData({...formData, rank: e.target.value as Rank})}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none"
                           >
                              {['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Ascendant', 'Immortal', 'Radiant'].map(r => <option key={r} value={r}>{r}</option>)}
                           </select>
                        </div>
                        <div className="space-y-2">
                           <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center"><UserIcon size={14} className="mr-2" /> Role</label>
                           <select 
                            value={formData.role}
                            onChange={(e) => setFormData({...formData, role: e.target.value as Role})}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none"
                           >
                              {['Duelist', 'Controller', 'Sentinel', 'Initiator'].map(r => <option key={r} value={r}>{r}</option>)}
                           </select>
                        </div>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center"><MapIcon size={14} className="mr-2" /> Map</label>
                           <input 
                             value={formData.map}
                             onChange={(e) => setFormData({...formData, map: e.target.value})}
                             className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none"
                           />
                        </div>
                        <div className="space-y-2">
                           <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Agent</label>
                           <input 
                              value={formData.agent}
                              onChange={(e) => setFormData({...formData, agent: e.target.value})}
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none"
                           />
                        </div>
                     </div>

                     <div className="pt-6">
                        <button 
                          onClick={startAnalysis}
                          className="w-full py-4 bg-zyro-primary text-zyro-bg font-black uppercase text-sm rounded-xl glow-blue hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
                        >
                           <Zap size={18} />
                           <span>Start AI Coaching Analysis</span>
                        </button>
                     </div>
                  </div>
               </motion.div>
            )}

            {step === 3 && (
               <div className="max-w-xl mx-auto py-20 text-center space-y-12">
                  <div className="relative inline-block">
                     <div className="w-32 h-32 border-2 border-zyro-primary/20 rounded-full animate-ping absolute inset-0" />
                     <div className="w-32 h-32 border-2 border-zyro-primary rounded-full animate-pulse relative z-10 flex items-center justify-center">
                        <Terminal className="text-zyro-primary" size={40} />
                     </div>
                  </div>
                  <div className="space-y-4">
                     <h2 className="text-3xl font-display font-bold uppercase tracking-widest">Zyro is <span className="text-zyro-primary">Analyzing</span></h2>
                     <div className="space-y-2">
                        <div className="flex items-center justify-center space-x-3 text-sm text-gray-400">
                           <CheckCircle2 size={16} className="text-zyro-primary" />
                           <span>Loading Game Knowledge Engine...</span>
                        </div>
                        <div className="flex items-center justify-center space-x-3 text-sm text-gray-400">
                           <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-3 h-3 border-2 border-zyro-primary border-t-transparent rounded-full" />
                           <span>Inferring Scenario Logic...</span>
                        </div>
                        <div className="flex items-center justify-center space-x-3 text-sm text-gray-600">
                           <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
                           <span>Generating Pro Coaching Report...</span>
                        </div>
                     </div>
                  </div>
               </div>
            )}

            {step === 4 && analysisResult && (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto space-y-8">
                  <header className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-white/5 space-y-4 md:space-y-0">
                     <div className="space-y-1">
                        <span className="text-[10px] mono-font text-white/40 tracking-[0.2em] uppercase">Session ID // {analysisResult.id?.slice(0, 8).toUpperCase() || 'NEW-SESSION'}</span>
                        <h2 className="text-4xl display-font font-bold uppercase italic tracking-tighter leading-none">{analysisResult.scenarioTitle}</h2>
                     </div>
                     <div className="flex gap-4">
                        <div className="px-3 py-1 glass rounded text-[10px] font-bold uppercase flex items-center border-glow-cyan">
                           <Zap size={12} className="mr-2 text-zyro-primary" /> AI ANALYZED
                        </div>
                        <button className="px-6 py-2 bg-zyro-primary text-black font-bold uppercase text-xs rounded hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all">Export Report</button>
                     </div>
                  </header>

                  <div className="flex flex-col lg:flex-row gap-6">
                     <div className="flex-[1.2] space-y-6">
                        <div className="aspect-video rounded-xl overflow-hidden relative border border-white/10 border-glow-cyan group">
                           <div className="absolute inset-0 bg-black/40 z-10" />
                           <div className="absolute inset-0 flex items-center justify-center z-20">
                              <div className="w-16 h-16 rounded-full border-2 border-zyro-primary flex items-center justify-center bg-black/40 group-hover:scale-110 transition-transform">
                                 <Play size={24} className="text-zyro-primary fill-current ml-1" />
                              </div>
                           </div>
                           <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1024&q=80" alt="gameplay" className="w-full h-full object-cover" />
                           <div className="absolute top-4 left-4 z-30 px-3 py-1 bg-zyro-error/20 border border-zyro-error/40 text-zyro-error text-[10px] font-bold rounded uppercase tracking-wider">
                              {analysisResult.mistakes.length} Critical Mistakes
                           </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                           <div className="glass rounded-xl p-5 flex flex-col justify-between border-l-2 border-l-zyro-primary min-h-[100px]">
                              <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Analysis Score</p>
                              <p className="text-3xl font-bold display-font">84.2%</p>
                              <p className="text-[10px] text-zyro-primary">+12% vs last session</p>
                           </div>
                           <div className="glass rounded-xl p-5 flex flex-col justify-between border-l-2 border-l-zyro-secondary min-h-[100px]">
                              <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Scenario Logic</p>
                              <p className="text-xl font-bold display-font leading-tight">{formData.map} {formData.role}</p>
                              <p className="text-[10px] text-zyro-secondary">{formData.agent} Detected</p>
                           </div>
                           <div className="glass rounded-xl p-5 flex flex-col justify-between border-l-2 border-l-zyro-accent min-h-[100px]">
                              <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Coach Rating</p>
                              <p className="text-3xl font-bold display-font">B+</p>
                              <p className="text-[10px] text-zyro-accent">Focus: Mechanics</p>
                           </div>
                        </div>
                     </div>

                     <div className="flex-1 glass rounded-xl flex flex-col overflow-hidden">
                        <div className="bg-white/5 px-6 py-4 border-b border-white/5 flex justify-between items-center">
                           <h2 className="display-font font-bold text-lg text-zyro-primary cyan-glow">AI COACHING REPORT</h2>
                           <span className="mono-font text-[9px] opacity-40">STABLE // VER 2.0.4</span>
                        </div>
                        <div className="flex-1 p-6 space-y-8 overflow-y-auto max-h-[600px] no-scrollbar">
                           <div className="space-y-4">
                              <p className="text-[10px] text-white/40 mono-font tracking-[0.2em] uppercase mb-2 italic">🔴 CRITICAL MISTAKES FOUND</p>
                              {analysisResult.mistakes.map((m, i) => (
                                 <div key={i} className="p-4 bg-zyro-error/5 border border-zyro-error/20 rounded-lg relative hover:bg-zyro-error/10 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                       <h4 className="text-sm font-bold text-zyro-error uppercase tracking-tight">{m.label}</h4>
                                       <span className="text-[9px] mono-font opacity-40">00:{(i * 15) % 60}</span>
                                    </div>
                                    <p className="text-xs leading-relaxed text-white/70 italic opacity-90">{m.description}</p>
                                    <div className="mt-3 pt-3 border-t border-zyro-error/10 text-[10px] space-y-1">
                                       <p className="text-zyro-error/60 font-bold uppercase tracking-tighter">Why it failed: <span className="text-white/60 normal-case font-normal">{m.context}</span></p>
                                       <p className="text-zyro-primary/60 font-bold uppercase tracking-tighter">Pro standard: <span className="text-white/60 normal-case font-normal">{m.proComparison}</span></p>
                                    </div>
                                 </div>
                              ))}
                           </div>

                           <div className="space-y-4">
                              <p className="text-[10px] text-white/40 mono-font tracking-[0.2em] uppercase mb-2 italic">🔵 STRATEGIC INSIGHT</p>
                              <div className="p-5 glass rounded-lg border-l-2 border-l-zyro-primary italic text-sm text-cyan-50/90 font-medium">
                                 <p className="terminal-line leading-relaxed">{analysisResult.proInsight}</p>
                              </div>
                           </div>

                           <div className="space-y-4">
                              <p className="text-[10px] text-white/40 mono-font tracking-[0.2em] uppercase mb-2 italic">🟢 RECOMMENDED DRILL</p>
                              <div className="p-5 bg-zyro-success/5 border border-zyro-success/20 rounded-lg">
                                 <h4 className="text-xs font-bold text-zyro-success mb-2 uppercase tracking-widest">{analysisResult.practiceDrill.split(':')[0] || 'Corner Discipline'}</h4>
                                 <p className="text-[11px] text-white/70 leading-relaxed font-sans">{analysisResult.practiceDrill}</p>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div key="blog" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-4xl mx-auto space-y-8">
            <div className="text-center py-20 glass rounded-3xl space-y-4">
               <div className="w-16 h-16 bg-zyro-secondary/10 rounded-xl flex items-center justify-center mx-auto">
                  <BookOpen className="text-zyro-secondary" size={32} />
               </div>
               <h3 className="text-2xl font-display font-bold uppercase tracking-widest">Share Your <span className="text-zyro-secondary">Tactical Knowledge</span></h3>
               <p className="text-gray-500 max-w-sm mx-auto font-sans">Our Rich Text Editor is currently undergoing maintenance. Check back soon to share your guides.</p>
               <button className="px-8 py-3 bg-zyro-secondary/20 text-zyro-secondary border border-zyro-secondary/30 font-bold uppercase text-xs rounded-xl tracking-widest opacity-50 cursor-not-allowed">Launch Editor (Coming Soon)</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
