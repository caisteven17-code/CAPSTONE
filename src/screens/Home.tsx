import React from 'react';
import { 
  Church, GraduationCap, BookOpen, Map as MapIcon, Target, ChevronLeft, ChevronRight,
  Activity, TrendingUp, TrendingDown, ArrowRight, PieChart as PieChartIcon
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip 
} from 'recharts';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const institutionStats = [
  { 
    title: 'Parishes', 
    value: '86', 
    icon: Church,
    color: 'gold'
  },
  { 
    title: 'Vicariates', 
    value: '13', 
    icon: MapIcon,
    color: 'amber'
  },
  { 
    title: 'Seminaries', 
    value: '5', 
    icon: BookOpen,
    color: 'emerald'
  },
  { 
    title: 'Diocesan Schools', 
    value: '7', 
    icon: GraduationCap,
    color: 'purple'
  }
];

const financialMetrics = [
  {
    label: 'Monthly Total Collections',
    value: 'PHP 12,458,920',
    trend: '+12.5%',
    trendDir: 'up',
    icon: Activity
  },
  {
    label: 'Consumable Collections',
    value: 'PHP 8,245,150',
    trend: '+8.1%',
    trendDir: 'up'
  },
  {
    label: 'Monthly Disbursements',
    value: 'PHP 10,124,772',
    trend: '+5.2%',
    trendDir: 'down'
  }
];

const contributionData = [
  { name: 'Parishes', value: 65, color: '#D4AF37', page: 'parish', desc: 'Primary spiritual and community hubs' },
  { name: 'Seminaries', value: 15, color: '#1A1A1A', page: 'seminaries', desc: 'Clergy formation and vocations' },
  { name: 'Schools', value: 20, color: '#4A4A4A', page: 'school', desc: 'Educational mission and youth formation' },
];

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-[#FDFCFB]">
      {/* Hero Section - Restored based on user image */}
      <div className="relative w-full h-[600px] overflow-hidden">
        {/* Background Image Carousel (Simulated with one image for now as per the request) */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1548625361-195fe5772323?q=80&w=2000&auto=format&fit=crop" 
            alt="Diocese of San Pablo"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 tracking-tight"
          >
            Diocese of San Pablo
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mb-10 font-light leading-relaxed"
          >
            Guiding the faithful, nurturing vocations, and educating the youth in the heart of Laguna.
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('dashboard-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#d4af37] hover:bg-[#c4a027] text-black font-bold py-3 px-8 rounded-full flex items-center gap-2 shadow-2xl transition-all duration-300 text-sm"
          >
            <Target className="w-4 h-4" />
            Launch Dashboard
          </motion.button>
        </div>

        {/* Carousel Controls */}
        <button className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-all backdrop-blur-sm">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-all backdrop-blur-sm">
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
          <div className="w-2 h-2 rounded-full bg-white/40" />
          <div className="w-8 h-2 rounded-full bg-white" />
          <div className="w-2 h-2 rounded-full bg-white/40" />
        </div>
      </div>

      {/* Main Content Section */}
      <div id="dashboard-section" className="w-full bg-white py-16 border-b border-gray-100 relative z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Diocesan Institutions Section */}
          <div className="mb-0">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-2xl font-serif font-bold text-gray-900">Diocesan Institutions</h3>
              <div className="h-px flex-1 bg-gray-100 mx-8" />
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Institutional Snapshot</div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {institutionStats.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => {
                    if (card.title === 'Parishes') onNavigate('parish');
                    else if (card.title === 'Seminaries') onNavigate('seminaries');
                    else if (card.title === 'Diocesan Schools') onNavigate('school');
                  }}
                  className={`bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 group text-center flex flex-col items-center cursor-pointer`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-500 ${
                    card.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                    card.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                    card.color === 'gold' ? 'bg-gold-50 text-gold-600' :
                    card.color === 'amber' ? 'bg-amber-50 text-amber-600' :
                    'bg-purple-50 text-purple-600'
                  }`}>
                    <card.icon className="w-7 h-7" />
                  </div>
                  
                  <div className="text-5xl font-serif font-bold text-gray-900 mb-2">{card.value}</div>
                  <div className="text-base font-bold text-gray-900 uppercase tracking-widest">{card.title}</div>
                  <div className="w-8 h-1 bg-gold-500/20 mt-4 rounded-full group-hover:w-16 transition-all duration-500" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Financial Stewardship Section - Restored */}
          <div className="mt-20">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-2xl font-serif font-bold text-gray-900">Financial Stewardship</h3>
              <div className="h-px flex-1 bg-gray-100 mx-8" />
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Consolidated Funds</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {financialMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.08)] border border-gray-50 flex flex-col hover:shadow-2xl transition-all duration-500"
                >
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 leading-tight">
                    {metric.label}
                  </div>
                  <div className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight">
                    {metric.value}
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-3">
                      <div className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-[11px] font-bold ${
                        metric.trendDir === 'up' 
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100/50' 
                          : 'bg-rose-50 text-rose-600 border border-rose-100/50'
                      }`}>
                        {metric.trendDir === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        {metric.trend}
                      </div>
                      <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">VS LY</span>
                    </div>
                    {metric.icon && (
                      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 border border-gray-100">
                        <metric.icon className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contribution Breakdown Section - Restored */}
          <div className="mt-24 pt-20 border-t border-gray-100">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 space-y-8">
                <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-gray-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-xl">
                  <PieChartIcon className="w-4 h-4 text-[#d4af37]" />
                  Diocesan Contribution Mix
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-[1.1]">
                    Resource & Impact <br />
                    <span className="text-[#d4af37] italic">Distribution</span>
                  </h2>
                  <p className="text-lg text-gray-500 leading-relaxed font-light max-w-xl">
                    Our mission is fueled by the collective efforts of our parishes, seminaries, and schools. This breakdown reflects the strategic allocation of resources across our diocesan pillars.
                  </p>
                </div>
                
                <div className="space-y-4">
                  {contributionData.map((item, index) => (
                    <motion.button
                      key={index}
                      onClick={() => {
                        onNavigate(item.page);
                      }}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className={`w-full group flex items-center justify-between p-6 bg-gray-50 hover:bg-white hover:shadow-2xl rounded-[2rem] border border-transparent hover:border-[#d4af37]/20 transition-all duration-500 text-left`}
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
                        <div>
                          <div className="text-lg font-bold text-gray-900">{item.name}</div>
                          <div className="text-xs text-gray-400 font-medium tracking-wide">{item.desc}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-2xl font-serif font-bold text-gray-900">{item.value}%</div>
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-[#d4af37] group-hover:text-white transition-all duration-500">
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="flex-1 w-full h-[500px] relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={contributionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={130}
                          outerRadius={190}
                          paddingAngle={10}
                          dataKey="value"
                          stroke="none"
                          onClick={(data: any) => onNavigate(data.page)}
                          className="cursor-pointer outline-none"
                        >
                          {contributionData.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={entry.color}
                              className="hover:opacity-80 transition-opacity duration-500"
                            />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            borderRadius: '24px', 
                            border: 'none', 
                            boxShadow: '0 25px 50px rgba(0,0,0,0.12)',
                            padding: '16px 24px',
                            fontFamily: 'serif'
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="absolute flex flex-col items-center text-center pointer-events-none">
                    <div className="text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] mb-2">Total Impact</div>
                    <div className="text-6xl font-serif font-bold text-gray-900">100%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
