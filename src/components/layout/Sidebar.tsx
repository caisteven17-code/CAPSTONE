import React from 'react';
import { 
  Home, 
  Church, 
  BookOpen, 
  GraduationCap, 
  Briefcase, 
  Settings,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';
import { APP_CONFIG } from '../../constants';

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  role: string;
}

export function Sidebar({ activeTab, onNavigate, role }: SidebarProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'parish', label: 'Parishes', icon: Church },
    { id: 'seminaries', label: 'Seminaries', icon: BookOpen },
    { id: 'school', label: 'Schools', icon: GraduationCap },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'aitwin', label: 'AI Twin', icon: Zap },
  ];

  if (role !== 'bishop' && role !== 'admin') return null;

  return (
    <aside className="hidden md:flex flex-col w-64 bg-church-green text-white h-screen sticky top-0 left-0 z-40 shadow-xl border-r border-white/10">
      {/* Logo Section */}
      <div className="p-6 flex items-center gap-3 border-b border-white/10 bg-black">
        <div className="w-12 h-12 bg-white/5 rounded-2xl p-2 shadow-2xl border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
          <img 
            src={APP_CONFIG.logoPath} 
            alt="Diocese Logo" 
            className="w-full h-full object-contain filter brightness-110 drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]"
          />
        </div>
        <div className="flex flex-col">
          <h1 className="text-[10px] font-black tracking-[0.2em] text-white/40 leading-none mb-1">DIOCESE OF</h1>
          <h2 className="text-sm font-serif font-bold text-gold-400 tracking-wide uppercase leading-tight">San Pablo</h2>
        </div>
      </div>

      {/* Navigation Section */}
      <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] px-4 mb-4">Main Menu</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group ${
                isActive 
                  ? 'bg-white/10 text-gold-400 shadow-sm' 
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-gold-400' : 'text-white/40 group-hover:text-white/60'}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              {isActive && (
                <motion.div 
                  layoutId="activeIndicator"
                  className="w-1.5 h-1.5 bg-gold-400 rounded-full"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Section */}
      <div className="p-6 border-t border-white/10">
        <button 
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
            activeTab === 'settings' 
              ? 'bg-white/10 text-gold-400' 
              : 'text-white/70 hover:bg-white/5 hover:text-white'
          }`}
        >
          <Settings className="w-5 h-5 text-white/40" />
          <span className="text-sm font-medium">Settings</span>
        </button>
      </div>
    </aside>
  );
}
