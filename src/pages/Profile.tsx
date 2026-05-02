import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, Shield, Zap, BookOpen, Heart, Video } from 'lucide-react';
import { MOCK_USER, MOCK_CLIPS, MOCK_BLOGS } from '../constants';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('clips');
  const user = MOCK_USER;

  const stats = [
    { label: 'Clips', value: '12', icon: Video },
    { label: 'Blogs', value: '1', icon: BookOpen },
    { label: 'AI Sessions', value: '28', icon: Zap },
    { label: 'Mistakes Resolved', value: '32', icon: Shield },
  ];

  return (
    <div className="space-y-12 py-10 pb-20">
      {/* Header / Banner */}
      <div className="relative rounded-[2rem] overflow-hidden group">
         <div className="absolute inset-0 bg-gradient-to-br from-zyro-primary/20 via-zyro-bg to-zyro-secondary/20" />
         <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=1200&q=80')] bg-cover bg-center grayscale scale-110" />
         </div>
         
         <div className="relative z-10 px-10 py-16 md:py-24 flex flex-col md:flex-row items-center md:items-end gap-8">
            <div className="relative group">
               <div className="absolute -inset-2 bg-gradient-to-r from-zyro-primary to-zyro-secondary rounded-full blur opacity-20 group-hover:opacity-40 transition" />
               <img 
                 src={user.avatarUrl} 
                 alt="avatar" 
                 className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-zyro-bg relative z-10 object-cover" 
               />
               <div className="absolute -bottom-2 -right-2 bg-zyro-primary text-zyro-bg p-2 rounded-full z-20 border-4 border-zyro-bg glow-blue">
                  <Shield size={20} />
               </div>
            </div>

            <div className="flex-1 space-y-4 text-center md:text-left">
               <div className="space-y-1">
                  <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-none">{user.username}</h1>
                  <div className="flex items-center justify-center md:justify-start space-x-3">
                     <span className="text-xl font-bold text-zyro-primary uppercase tracking-widest">{user.rank}</span>
                     <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                     <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">{user.mainRole} Main</span>
                  </div>
               </div>
               <p className="text-gray-400 max-w-lg font-sans">
                  Grinding to Radiant with Jett. Using Zyro to fix my wide peeks and improve utility timing.
               </p>
            </div>

            <div className="flex gap-4">
               <button className="px-6 py-2.5 glass border-white/10 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all flex items-center">
                  <Settings size={16} className="mr-2" /> Edit Profile
               </button>
            </div>
         </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4">
         {stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left space-y-1">
               <div className="flex items-center justify-center md:justify-start space-x-2 text-gray-500">
                  <stat.icon size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{stat.label}</span>
               </div>
               <p className="text-3xl font-display font-bold text-white tracking-widest">{stat.value}</p>
            </div>
         ))}
      </div>

      {/* Tabs */}
      <div className="space-y-8">
         <div className="flex items-center space-x-8 border-b border-white/5 pb-px">
            {['clips', 'blogs', 'bookmarks'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
                   activeTab === tab ? 'text-zyro-primary' : 'text-gray-500 hover:text-white'
                }`}
              >
                {tab === 'clips' ? 'My Clips' : tab === 'blogs' ? 'My Blogs' : 'Bookmarks'}
                {activeTab === tab && <motion.div layoutId="profileTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-zyro-primary glow-blue" />}
              </button>
            ))}
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeTab === 'clips' && MOCK_CLIPS.map((clip, i) => (
              <div key={clip.id} className="glass rounded-2xl overflow-hidden group hover:border-zyro-primary/30 transition-all">
                 <div className="aspect-video relative overflow-hidden">
                    <img src={clip.thumbnailUrl} alt="clip" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute top-3 right-3 bg-zyro-primary text-zyro-bg px-2 py-0.5 rounded text-[8px] font-black uppercase">AI Analyzed</div>
                 </div>
                 <div className="p-4 space-y-3">
                    <h3 className="font-bold text-white truncate">{clip.title}</h3>
                    <div className="flex items-center justify-between text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                       <span>{clip.map} • {clip.agent}</span>
                       <div className="flex items-center space-x-2">
                          <Heart size={12} className="text-zyro-primary" />
                          <span>{clip.reactions.clutch + clip.reactions.clean}</span>
                       </div>
                    </div>
                 </div>
              </div>
            ))}
            
            {activeTab === 'blogs' && MOCK_BLOGS.map((blog) => (
              <div key={blog.id} className="glass rounded-2xl overflow-hidden group hover:border-zyro-secondary/30 transition-all">
                <div className="h-32 bg-zyro-secondary/10 flex items-center justify-center border-b border-white/5">
                   <BookOpen size={40} className="text-zyro-secondary opacity-40" />
                </div>
                <div className="p-4 space-y-2">
                   <h3 className="font-bold text-white line-clamp-2 leading-tight">{blog.title}</h3>
                   <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">{blog.readTime} Read</p>
                </div>
              </div>
            ))}

            {activeTab === 'bookmarks' && (
               <div className="col-span-full py-20 text-center glass rounded-3xl">
                  <p className="text-gray-500 uppercase font-black tracking-widest text-xs">No bookmarks saved yet</p>
               </div>
            )}
         </div>
      </div>
    </div>
  );
}
