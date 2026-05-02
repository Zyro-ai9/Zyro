import React from 'react';
import { motion } from 'motion/react';
import { Search, ChevronRight, Hash, Clock, Heart } from 'lucide-react';
import { MOCK_BLOGS } from '../constants';

export default function Blog() {
  const featuredBlog = MOCK_BLOGS[0];

  return (
    <div className="space-y-12 py-10">
      {/* Search and Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-4xl font-display font-bold uppercase tracking-tight">STRATEGY <span className="text-zyro-secondary italic">VAULT</span></h2>
          <p className="text-gray-500">Master the intellectual side of Valorant with pro analysts.</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search guides..." 
            className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-zyro-secondary/50 text-sm w-72"
          />
        </div>
      </div>

      {/* Featured Long Card */}
      <section className="relative h-[480px] rounded-3xl overflow-hidden group cursor-pointer border border-white/5">
         <img 
           src={featuredBlog.coverImage} 
           alt="featured" 
           className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
         
         <div className="absolute bottom-0 left-0 p-8 md:p-12 space-y-6 max-w-3xl">
            <div className="flex items-center space-x-3">
               <span className="bg-zyro-secondary px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest text-white">Featured Analysis</span>
               <span className="flex items-center text-xs text-gray-300 font-medium">
                  <Clock size={14} className="mr-1" />
                  {featuredBlog.readTime}
               </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-[0.9] uppercase tracking-tighter group-hover:text-zyro-secondary transition-colors">
               {featuredBlog.title}
            </h1>
            <p className="text-lg text-gray-300 line-clamp-2 font-sans max-w-xl">
               {featuredBlog.excerpt}
            </p>
            <div className="flex items-center space-x-4 pt-4">
               <button className="px-8 py-3 bg-white text-black font-black uppercase text-sm rounded-lg hover:bg-zyro-secondary hover:text-white transition-all flex items-center">
                  Read Article <ChevronRight size={18} className="ml-2" />
               </button>
               <div className="flex items-center space-x-2">
                  <img src={featuredBlog.authorAvatar || 'https://via.placeholder.com/40'} alt="author" className="w-8 h-8 rounded-full border border-zyro-secondary" />
                  <div className="text-xs">
                     <p className="font-bold text-white">{featuredBlog.authorName}</p>
                     <p className="text-gray-500 font-bold uppercase text-[9px]">{featuredBlog.authorRank}</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...MOCK_BLOGS, ...MOCK_BLOGS].map((blog, idx) => (
          <motion.article
            key={blog.id + idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col glass rounded-2xl overflow-hidden group hover:border-zyro-secondary/30 transition-all"
          >
            <div className="relative h-48 overflow-hidden">
               <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
               <div className="absolute top-4 left-4 flex gap-2">
                  {blog.tags.slice(0, 1).map(tag => (
                    <span key={tag} className="bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest text-zyro-secondary border border-zyro-secondary/30">
                       {tag}
                    </span>
                  ))}
               </div>
            </div>
            <div className="p-6 space-y-4 flex flex-col flex-1">
               <h3 className="text-xl font-bold text-white group-hover:text-zyro-secondary transition-colors leading-tight">
                  {blog.title}
               </h3>
               <p className="text-sm text-gray-400 line-clamp-3 font-sans flex-1">
                  {blog.excerpt}
               </p>
               <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center space-x-2">
                     <Heart size={14} className="text-gray-500 group-hover:text-red-400 transition-colors" />
                     <span className="text-xs font-mono text-gray-500">{blog.likes}</span>
                  </div>
                  <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">{blog.readTime} Read</span>
               </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
