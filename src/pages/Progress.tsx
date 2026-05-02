import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart2, CheckCircle2, AlertTriangle, Clock, TrendingUp, ChevronDown, CheckSquare, Square, RefreshCcw } from 'lucide-react';
import { MOCK_CLIPS, MOCK_USER } from '../constants';

export default function Progress() {
  const [expandedSession, setExpandedSession] = useState<string | null>('c1');

  // Hardcoded for demo/display purposes, derived from specifications
  const recurringMistakes = [
    { label: 'Wide Peeking', count: 4, trend: 'increasing', sessionCount: 7 },
    { label: 'Panic Spraying', count: 2, trend: 'stable', sessionCount: 4 }
  ];

  return (
    <div className="space-y-12 py-10">
      <div className="space-y-2">
        <h2 className="text-4xl font-display font-bold uppercase tracking-tight">GROWTH <span className="text-zyro-primary italic">TRACKER</span></h2>
        <p className="text-gray-500">Master your weaknesses and visualize your journey to Radiant.</p>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         {[
           { label: 'Clips Analyzed', value: '12', icon: BarChart2, color: 'text-zyro-primary' },
           { label: 'Found Mistakes', value: '48', icon: AlertTriangle, color: 'text-zyro-error' },
           { label: 'Mistakes Resolved', value: '32', icon: CheckCircle2, color: 'text-zyro-success' },
           { label: 'Current Rank', value: MOCK_USER.rank, icon: TrendingUp, color: 'text-zyro-secondary' },
         ].map((stat, i) => (
           <div key={i} className="glass p-6 rounded-xl border-white/5 space-y-2 border-glow-cyan/20">
              <stat.icon className={stat.color} size={20} />
              <div className="space-y-0.5">
                 <p className="text-2xl display-font font-bold text-white tracking-widest">{stat.value}</p>
                 <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mono-font">{stat.label}</p>
              </div>
           </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Timeline */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold uppercase tracking-tight">Improvement <span className="text-zyro-primary">Timeline</span></h3>
              <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Sort: Newest First</div>
           </div>

           <div className="space-y-4 relative before:absolute before:left-8 before:top-4 before:bottom-0 before:w-px before:bg-white/5">
              {MOCK_CLIPS.map((clip, idx) => (
                <div key={clip.id} className="relative pl-16 space-y-3">
                   {/* Date Node */}
                   <div className="absolute left-6 top-8 w-4 h-4 bg-zyro-bg border-2 border-zyro-primary rounded-full glow-blue z-10" />
                   
                   <div 
                     onClick={() => setExpandedSession(expandedSession === clip.id ? null : clip.id)}
                     className={`glass rounded-2xl p-6 border-white/5 hover:border-zyro-primary/20 transition-all cursor-pointer group ${expandedSession === clip.id ? 'border-zyro-primary/30 ring-1 ring-zyro-primary/20' : ''}`}
                   >
                      <div className="flex items-start justify-between">
                         <div className="flex items-center space-x-4">
                            <div className="w-16 h-10 rounded overflow-hidden relative">
                               <img src={clip.thumbnailUrl} alt="thumb" className="w-full h-full object-cover" />
                               <div className="absolute inset-0 bg-zyro-primary/20" />
                            </div>
                            <div>
                               <p className="text-xs text-gray-500 font-mono">{(new Date(clip.createdAt)).toLocaleDateString()}</p>
                               <h4 className="font-bold text-white group-hover:text-zyro-primary transition-colors">{clip.title}</h4>
                            </div>
                         </div>
                         <div className="flex flex-col items-end">
                            <span className="text-[10px] font-black tracking-widest text-zyro-primary uppercase">Scenario: Post-Plant</span>
                            <ChevronDown className={`text-gray-500 transition-transform ${expandedSession === clip.id ? 'rotate-180 text-zyro-primary' : ''}`} size={16} />
                         </div>
                      </div>

                      <AnimatePresence>
                         {expandedSession === clip.id && (
                           <motion.div 
                             initial={{ height: 0, opacity: 0 }} 
                             animate={{ height: 'auto', opacity: 1 }} 
                             exit={{ height: 0, opacity: 0 }}
                             className="overflow-hidden pt-6 space-y-4"
                           >
                              <div className="py-2 border-t border-white/5">
                                 <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3">AI Focus Points</p>
                                 <div className="space-y-3">
                                    {[
                                      { label: 'Crosshair Placement', status: 'practiced' },
                                      { label: 'Rotation Speed', status: 'not-addressed' },
                                      { label: 'Utility Timing', status: 'recurring' }
                                    ].map((m, i) => (
                                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 group/mistake flex-wrap md:flex-nowrap gap-2">
                                         <div className="flex items-center space-x-3">
                                            {m.status === 'practiced' ? (
                                               <CheckSquare size={16} className="text-green-400" />
                                            ) : m.status === 'recurring' ? (
                                               <RefreshCcw size={16} className="text-red-400" />
                                            ) : (
                                               <Square size={16} className="text-gray-600" />
                                            )}
                                            <span className={`text-sm font-medium ${m.status === 'practiced' ? 'text-gray-500 line-through' : 'text-gray-300'}`}>
                                               {m.label}
                                            </span>
                                         </div>
                                         <div className="flex items-center space-x-2">
                                            {m.status === 'recurring' && <span className="text-[8px] bg-red-400/20 text-red-400 px-1.5 py-0.5 rounded font-black uppercase tracking-widest">High Priority</span>}
                                            <button className="text-[10px] text-gray-500 hover:text-white uppercase font-bold tracking-widest">Full Report</button>
                                         </div>
                                      </div>
                                    ))}
                                 </div>
                              </div>
                           </motion.div>
                         )}
                      </AnimatePresence>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
           <div className="glass p-6 rounded-3xl border-zyro-primary/20 space-y-6 glow-blue relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                 <AlertTriangle size={80} />
              </div>
              <div className="space-y-1 relative z-10">
                 <h4 className="text-sm font-black uppercase tracking-widest text-red-400">Recurring Alerts</h4>
                 <h3 className="text-xl font-display font-bold leading-none">TACTICAL <span className="text-zyro-primary italic">LEAKS</span></h3>
              </div>

              <div className="space-y-4 relative z-10">
                 {recurringMistakes.map((m, i) => (
                   <div key={i} className="p-4 bg-red-400/5 border border-red-400/10 rounded-xl space-y-3 group hover:border-red-400/30 transition-all">
                      <div className="flex items-center justify-between">
                         <span className="font-bold text-white text-sm">{m.label}</span>
                         <span className="text-[10px] bg-red-400 text-zyro-bg px-1.5 py-0.5 rounded font-black">{m.count}x Detected</span>
                      </div>
                      <div className="flex items-center justify-between text-[9px] text-gray-500 font-bold uppercase tracking-widest">
                         <span>Pattern found in {m.sessionCount} sessions</span>
                         <span className="text-red-400 flex items-center"><TrendingUp size={10} className="mr-1" /> Increasing</span>
                      </div>
                      <button className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-[9px] font-black uppercase tracking-widest text-zyro-primary transition-all">Review Practice Drill</button>
                   </div>
                 ))}
              </div>
           </div>

           <div className="glass p-8 rounded-3xl space-y-6">
              <div className="space-y-1">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-zyro-primary">Platform Insight</h4>
                 <p className="text-gray-400 text-sm leading-relaxed">
                    You've improved your <span className="text-white font-bold">Entry Success Rate</span> by 14% over the last 7 days. Your Jett mechanics are now on par with Platinum-3 standards.
                 </p>
              </div>
              <div className="pt-2">
                 <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '68%' }} className="h-full bg-zyro-primary glow-blue" />
                 </div>
                 <p className="text-[9px] font-bold text-zyro-primary uppercase tracking-[0.2em] mt-2">68% Rank Goal Progress</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
