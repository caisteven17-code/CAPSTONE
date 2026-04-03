import React, { useState } from 'react';
import { Calendar, ChevronDown, Church, Search, Check } from 'lucide-react';
import { APP_CONFIG } from '../../constants';
import { motion, AnimatePresence } from 'motion/react';
import type { Role, Timeframe } from '../../types';

interface TopNavProps {
  onNavigate?: (page: string) => void;
  role?: Role;
  currentPage?: string;
  timeframe?: Timeframe;
  onTimeframeChange?: (timeframe: Timeframe) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export function TopNav({ 
  onNavigate, 
  role = 'bishop', 
  currentPage = 'home', 
  timeframe = '6m', 
  onTimeframeChange,
  searchQuery = '',
  onSearchChange
}: TopNavProps) {
  const [showTimeframeDropdown, setShowTimeframeDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const timeframeLabels: Record<Timeframe, string> = {
    '6m': 'Past 6 Months',
    '1y': 'Past 1 Year',
    'all': 'All Time'
  };

  const handleTimeframeSelect = (tf: Timeframe) => {
    onTimeframeChange?.(tf);
    setShowTimeframeDropdown(false);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'parish', label: 'Parish' },
    { id: 'seminaries', label: 'Seminaries' },
    { id: 'school', label: 'School' },
    { id: 'projects', label: 'Projects' },
  ];

  const handleNavigate = (page: string) => {
    onNavigate?.(page);
    setIsMobileMenuOpen(false);
  };

  if (role === 'priest' || role === 'school' || role === 'seminary') {
    const entityLabel = role === 'school' ? 'School' : role === 'seminary' ? 'Seminary' : 'Parish';
    const entityName = role === 'school' ? 'SAN PABLO DIOCESAN CATHOLIC SCHOOL' : role === 'seminary' ? 'ST. PETER\'S COLLEGE SEMINARY' : 'SAN ISIDRO LABRADOR PARISH';
    const leaderTitle = role === 'school' ? 'School Director' : role === 'seminary' ? 'Rector' : 'Parish Priest';
    const leaderName = role === 'school' ? 'Rev. Fr. John Doe' : role === 'seminary' ? 'Rev. Fr. James Smith' : 'Rev. Fr. Noel Artillaga';

    return (
      <header className="bg-black text-white border-b border-gray-800 sticky top-0 z-50 h-20 flex items-center w-full">
        <div className="flex items-center justify-between w-full px-4 md:px-8">
          {/* Logo & Title */}
          <div className="flex items-center gap-4 overflow-hidden flex-1">
            <div className="w-10 h-10 md:w-12 md:h-12 border border-[#D4AF37] rounded-lg flex items-center justify-center text-[#D4AF37] shadow-md shrink-0">
              <Church className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div className="flex flex-col min-w-0">
              <h1 className="text-lg md:text-2xl font-serif font-bold text-[#D4AF37] tracking-tight leading-none mb-1 truncate">{entityLabel} Financial Dashboard</h1>
              <p className="text-[10px] md:text-sm font-bold text-white/80 tracking-wider uppercase mb-0.5 truncate">{entityName}</p>
              <p className="text-[9px] md:text-xs text-white/40 truncate">{leaderTitle}: {leaderName}</p>
            </div>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 w-full max-w-xs group focus-within:bg-white/10 focus-within:border-gold-500/50 focus-within:ring-4 focus-within:ring-gold-500/10 transition-all duration-500 mx-4">
            <Search className="w-4 h-4 text-white/30 group-focus-within:text-gold-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search analytics..." 
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-white/20 font-medium"
            />
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative hidden sm:block">
              <button 
                onClick={() => setShowTimeframeDropdown(!showTimeframeDropdown)}
                className="flex items-center gap-2 bg-white text-church-green px-3 md:px-4 py-2 md:py-2.5 rounded-full text-sm font-bold hover:bg-gray-100 transition-colors border border-gray-200"
              >
                <Calendar className="w-3 h-3 md:w-4 md:h-4 text-church-green/60" />
                <span className="hidden md:inline">{timeframeLabels[timeframe]}</span>
                <span className="md:hidden">{timeframe}</span>
                <ChevronDown className={`w-3 h-3 md:w-4 md:h-4 text-church-green/60 transition-transform ${showTimeframeDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showTimeframeDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-[60] animate-in fade-in zoom-in duration-200">
                  {(Object.keys(timeframeLabels) as Timeframe[]).map((tf) => (
                    <button
                      key={tf}
                      onClick={() => handleTimeframeSelect(tf)}
                      className="w-full px-4 py-2.5 text-left text-sm font-medium hover:bg-gray-50 flex items-center justify-between transition-colors"
                    >
                      <span className={timeframe === tf ? 'text-gold-600 font-bold' : 'text-gray-600'}>
                        {timeframeLabels[tf]}
                      </span>
                      {timeframe === tf && <Check className="w-4 h-4 text-gold-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </header>
    );
  }

  if (role === 'bishop' || role === 'admin') {
    return (
      <header className="bg-black text-white border-b border-white/10 sticky top-0 z-30 h-16 md:h-20 flex items-center w-full">
        <div className="flex items-center justify-between w-full px-4 md:px-8">
          {/* Left Side: Page Title (Mobile only) or Search (Desktop) */}
          <div className="flex items-center gap-4 flex-1">
            <div className="md:hidden w-8 h-8 bg-black rounded-lg flex items-center justify-center p-1 border border-white/10">
              <img 
                src={APP_CONFIG.logoPath} 
                alt="Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="hidden md:flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 w-full max-w-md group focus-within:bg-white/10 focus-within:border-gold-500/50 focus-within:ring-4 focus-within:ring-gold-500/10 transition-all duration-500">
              <Search className="w-4 h-4 text-white/30 group-focus-within:text-gold-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search entities, reports, or analytics..." 
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
                className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-white/20 font-medium"
              />
            </div>
            <h1 className="md:hidden text-sm font-bold text-white uppercase tracking-tight truncate">
              {currentPage === 'home' ? 'Diocese Hub' : currentPage.replace('-', ' ')}
            </h1>
          </div>
          
          {/* Right Side: Actions */}
          <div className="flex items-center gap-3 md:gap-6">
            <div className="relative">
              <button 
                onClick={() => setShowTimeframeDropdown(!showTimeframeDropdown)}
                className="flex items-center gap-2 bg-white/10 text-white px-3 md:px-5 py-2 md:py-2.5 rounded-full text-[10px] md:text-xs font-bold hover:bg-white/20 transition-colors border border-white/20"
              >
                <Calendar className="w-3 h-3 md:w-4 md:h-4 text-white/40" />
                <span className="hidden sm:inline">{timeframeLabels[timeframe]}</span>
                <span className="sm:hidden">{timeframe}</span>
                <ChevronDown className={`w-3 h-3 md:w-4 md:h-4 text-white/40 transition-transform ${showTimeframeDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showTimeframeDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-[60] animate-in fade-in zoom-in duration-200">
                  {(Object.keys(timeframeLabels) as Timeframe[]).map((tf) => (
                    <button
                      key={tf}
                      onClick={() => handleTimeframeSelect(tf)}
                      className="w-full px-4 py-2.5 text-left text-sm font-medium hover:bg-gray-50 flex items-center justify-between transition-colors"
                    >
                      <span className={timeframe === tf ? 'text-gold-600 font-bold' : 'text-church-green'}>
                        {timeframeLabels[tf]}
                      </span>
                      {timeframe === tf && <Check className="w-4 h-4 text-gold-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    );
  }
}
