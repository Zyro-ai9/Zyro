import React from 'react';
import { motion } from 'motion/react';
import { Play, TrendingUp, Shield, Zap } from 'lucide-react';
import { MOCK_CLIPS, MOCK_BLOGS, MOCK_USER } from '../constants';

export default function Home({ onUploadClick, onBrowseClick }: { onUploadClick: () => void, onBrowseClick: () => void }) {
  return (
    <div className="space-y-16 py-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl p-12 lg:p-20 glass border-zyro-primary/20">
        <div className="relative z-10 max-w-2xl space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-zyro-primary/10 border border-zyro-primary/20 text-zyro-primary text-xs font-bold uppercase tracking-widest"
          >
            <Zap size={14} />
            <span>AI-Powered Performance</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-6xl lg:text-8xl font-display font-bold leading-none tracking-tight uppercase"
          >
            Turn Every Clip Into <span className="text-zyro-primary">Coaching</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-400 font-sans"
          >
            Upload your Valorant gameplay and get instant pro-level feedback. 
            No more guessing. Just data, logic, and rapid improvement.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={onUploadClick}
              className="px-8 py-4 bg-zyro-primary text-zyro-bg font-bold rounded-lg hover:scale-105 transition-transform glow-blue uppercase tracking-tighter"
            >
              Upload Your First Clip
            </button>
            <button 
              onClick={onBrowseClick}
              className="px-8 py-4 glass text-white font-bold rounded-lg hover:bg-white/10 transition-colors uppercase tracking-tighter border-white/20"
            >
              Browse Community
            </button>
          </motion.div>
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 pointer-events-none overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-l from-zyro-primary/40 to-transparent" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-zyro-primary/10 rounded-full animate-pulse" />
        </div>
      </section>

      {/* Activity strip */}
      <div className="glass border-y border-white/5 py-4 overflow-hidden relative">
        <div className="flex animate-[scroll_30s_linear_infinite] whitespace-nowrap space-x-12 px-4 uppercase font-mono text-xs text-zyro-primary/60">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="flex items-center">
              <TrendingUp size={14} className="mr-2" />
              Agent#4422 just received AI feedback on ASCENT • {(i + 1) * 2} min ago
            </span>
          ))}
        </div>
      </div>

      {/* Featured Clips Section */}
      <section className="space-y-8">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-display font-bold uppercase tracking-tight">Featured <span className="text-zyro-primary">Clips</span></h2>
            <p className="text-gray-500 text-sm">Most analyzed community highlights</p>
          </div>
          <button onClick={onBrowseClick} className="text-zyro-primary text-sm hover:underline uppercase font-bold tracking-widest">View All Clips</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_CLIPS.map((clip, idx) => (
            <motion.div
              key={clip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group glass rounded-xl overflow-hidden hover:border-zyro-primary/40 transition-all duration-300"
            >
              <div className="relative aspect-video overflow-hidden">
                <img src={clip.thumbnailUrl} alt={clip.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                   <div className="flex items-center space-x-2 text-[10px] font-bold text-zyro-primary">
                      <Shield size={12} />
                      <span className="uppercase">{clip.agent} • {clip.map}</span>
                   </div>
                </div>
                <div className="absolute top-3 right-3 bg-zyro-bg/80 backdrop-blur-md px-2 py-1 rounded border border-zyro-primary/20 text-[10px] font-bold text-zyro-primary flex items-center space-x-1">
                   <span>🤖 AI Found {clip.mistakesCount} mistakes</span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-12 h-12 bg-zyro-primary text-zyro-bg rounded-full flex items-center justify-center glow-blue">
                      <Play size={20} className="fill-current" />
                   </div>
                </div>
              </div>
              <div className="p-4 space-y-3">
                 <div className="flex items-center space-x-3 mb-1">
                    <img src={MOCK_USER.avatarUrl} alt="author" className="w-6 h-6 rounded-full" />
                    <span className="text-xs font-semibold">{clip.username}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-zyro-secondary/20 text-zyro-secondary font-bold">{clip.userRank}</span>
                 </div>
                 <h3 className="font-bold text-white group-hover:text-zyro-primary transition-colors truncate">{clip.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Blog Posts */}
      <section className="space-y-8 pb-16">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-display font-bold uppercase tracking-tight">Growth <span className="text-zyro-secondary">Guides</span></h2>
            <p className="text-gray-500 text-sm">Strategic insights from the community</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {MOCK_BLOGS.map((blog) => (
             <div key={blog.id} className="glass rounded-2xl overflow-hidden flex flex-col md:flex-row group hover:border-zyro-secondary/40 transition-all">
                <div className="w-full md:w-2/5 aspect-[4/3] relative overflow-hidden">
                   <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-6 flex-1 space-y-4 flex flex-col justify-center">
                   <div className="flex items-center space-x-2">
                      <span className="text-[10px] px-2 py-1 rounded bg-zyro-secondary/10 border border-zyro-secondary/30 text-zyro-secondary font-bold uppercase tracking-widest">{blog.tags[0]}</span>
                      <span className="text-[10px] text-gray-500">{blog.readTime} read</span>
                   </div>
                   <h3 className="text-xl font-bold text-white group-hover:text-zyro-secondary transition-colors leading-tight">{blog.title}</h3>
                   <p className="text-sm text-gray-400 line-clamp-2">{blog.excerpt}</p>
                   <div className="flex items-center space-x-2 pt-2">
                      <img src={MOCK_USER.avatarUrl} alt="author" className="w-5 h-5 rounded-full" />
                      <span className="text-[10px] font-medium text-gray-300">{blog.authorName}</span>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </section>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
