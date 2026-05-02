import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Play, Shield, TrendingUp, Heart, MessageSquare } from 'lucide-react';
import { MOCK_CLIPS, MOCK_USER } from '../constants';

export default function Clips() {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const filters = ['All', 'Clutch', 'Misplay', 'Entry', 'Utility', 'Site Hold'];

  return (
    <div className="space-y-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-4xl font-display font-bold uppercase tracking-tight">COMMUNITY <span className="text-zyro-primary italic">FEED</span></h2>
          <p className="text-gray-500">Every clip is a lesson. See what the community is learning.</p>
        </div>
        
        <div className="flex gap-4">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Search clips..." 
                className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-zyro-primary/50 text-sm w-64"
              />
           </div>
           <button className="glass p-2 rounded-lg text-gray-400 hover:text-white transition-colors border-white/20">
              <Filter size={18} />
           </button>
        </div>
      </div>

      <div className="flex space-x-2 overflow-x-auto pb-2 no-scrollbar">
         {filters.map((filter) => (
           <button
             key={filter}
             onClick={() => setActiveFilter(filter)}
             className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
               activeFilter === filter 
                ? 'bg-zyro-primary text-zyro-bg' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
             }`}
           >
             {filter}
           </button>
         ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_CLIPS.map((clip, idx) => (
          <motion.div
            key={clip.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group flex flex-col bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden hover:border-zyro-primary/30 transition-all duration-300"
          >
            {/* Video Preview */}
            <div className="relative aspect-video overflow-hidden bg-black">
              <img src={clip.thumbnailUrl} alt={clip.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
              
              <div className="absolute top-4 left-4">
                 <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
                    <img src={MOCK_USER.avatarUrl} alt="author" className="w-5 h-5 rounded-full" />
                    <span className="text-[10px] font-bold tracking-wider">{clip.username}</span>
                    <span className="text-[8px] px-1 py-0.25 rounded bg-zyro-primary text-zyro-bg font-black uppercase">{clip.userRank}</span>
                 </div>
              </div>

              <div className="absolute bottom-4 left-4">
                 <div className="flex items-center space-x-2 text-[10px] font-bold text-white uppercase drop-shadow-lg">
                    <span className="bg-zyro-primary/20 backdrop-blur-sm px-2 py-0.5 rounded">{clip.agent}</span>
                    <span className="bg-white/10 backdrop-blur-sm px-2 py-0.5 rounded">{clip.map}</span>
                 </div>
              </div>

              <div className="absolute top-4 right-4 bg-zyro-primary text-zyro-bg px-2 py-0.5 rounded text-[9px] font-black uppercase glow-blue">
                 AI Analysis Active
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-14 h-14 bg-zyro-primary text-zyro-bg rounded-full flex items-center justify-center glow-blue scale-90 group-hover:scale-100 transition-transform">
                  <Play size={24} className="fill-current ml-1" />
                </div>
              </div>
            </div>

            {/* Meta Data */}
            <div className="p-5 space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white group-hover:text-zyro-primary transition-colors leading-tight truncate">{clip.title}</h3>
                <p className="text-xs text-gray-500 flex items-center">
                  <TrendingUp size={12} className="mr-1 text-zyro-primary" />
                  {clip.mistakesCount} tactical mistakes identified by AI
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                 <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 text-gray-400 hover:text-white cursor-pointer transition-colors">
                       <Heart size={16} />
                       <span className="text-xs font-mono">{clip.reactions.clutch + clip.reactions.clean}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-400 hover:text-white cursor-pointer transition-colors">
                       <MessageSquare size={16} />
                       <span className="text-xs font-mono">12</span>
                    </div>
                 </div>
                 <div className="text-[10px] text-gray-600 font-medium">2 hours ago</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
