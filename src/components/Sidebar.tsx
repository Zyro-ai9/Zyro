import React from 'react';
import { motion } from 'motion/react';
import { Home, Video, BookOpen, PlusSquare, BarChart2, User, LogOut } from 'lucide-react';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  user: any;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'clips', label: 'Clips', icon: Video },
  { id: 'blog', label: 'Blog', icon: BookOpen },
  { id: 'creator', label: 'Creator Hub', icon: PlusSquare },
  { id: 'progress', label: 'Progress', icon: BarChart2 },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function Sidebar({ activePage, setActivePage, user }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-60 glass border-r border-white/5 flex flex-col z-50">
      <div className="p-8 pb-12">
        <h1 className="text-3xl display-font font-bold text-zyro-primary cyan-glow">
          ZYRO
        </h1>
        <div className="h-0.5 w-12 bg-zyro-primary mt-1"></div>
      </div>

      <nav className="flex-1 px-2 space-y-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center space-x-4 px-6 py-3 transition-all duration-300 relative group sidebar-link ${
                isActive 
                  ? 'text-white border-l-3 border-zyro-primary bg-white/5' 
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-zyro-primary' : 'opacity-70 group-hover:opacity-100'} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5 bg-black/20">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-zyro-secondary to-zyro-primary flex items-center justify-center font-bold text-white shadow-lg">
            {user?.username?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold truncate text-white uppercase">{user?.username}</p>
            <p className="text-[10px] text-white/40 mono-font">{user?.rank}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
