import React, { useState, useMemo, useEffect } from 'react';
import { TrendingUp, AlertTriangle, ArrowUpDown, Search, BrainCircuit, HeartPulse, Info, X, TrendingDown, Filter, Download, ChevronRight, ArrowUpRight, ArrowDownRight, Menu, Settings, Bell, User, LogOut, HelpCircle, FileText, Activity, Target, Zap, Clock, CalendarDays, Sparkles, ArrowRight, ArrowUp } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer,
  Line, LineChart, AreaChart, Area, ComposedChart, PieChart, Pie, Cell, Tooltip, Legend
} from 'recharts';
import { dataService } from '../services/dataService';
import { FinancialRecord, FinancialHealthScore, DiagnosticResult } from '../types';
import { auth } from '../firebase';
import { FinancialHealthGauge } from '../components/ui/FinancialHealthGauge';
import { HealthDimensionBar } from '../components/ui/HealthDimensionBar';
import { DiagnosticCard } from '../components/ui/DiagnosticCard';
import { StewardChatbot } from '../components/ui/StewardChatbot';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { motion, AnimatePresence } from 'motion/react';
import { usePriestDashboardData } from '../hooks/usePriestDashboardData';
import { FadeIn } from '../components/ui/FadeIn';
import type { Timeframe } from '../types';

interface PriestDashboardProps {
  role?: 'priest' | 'school' | 'seminary' | 'bishop';
  entityName?: string;
  entityType?: string;
  entityClass?: string;
  isEmbedded?: boolean;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  timeframe?: Timeframe;
}

export function PriestDashboard({ 
  role = 'priest',
  entityName,
  entityType,
  entityClass,
  isEmbedded = false,
  searchQuery = '',
  onSearchChange,
  timeframe = '6m'
}: PriestDashboardProps) {
  const [analyticsView, setAnalyticsView] = useState<'descriptive' | 'predictive' | 'prescriptive' | 'health'>('descriptive');
  const [selectedDiagnostic, setSelectedDiagnostic] = useState<DiagnosticResult | null>(null);

  const mappedType = useMemo(() => {
    if (role === 'priest') return 'parish';
    if (role === 'school') return 'school';
    if (role === 'seminary') return 'seminary';
    return 'parish';
  }, [role]);

  const currentEntityId = useMemo(() => isEmbedded ? entityName : auth.currentUser?.uid, [isEmbedded, entityName]);

  const { 
    records, 
    healthScore, 
    kpis, 
    isLoading, 
    userEntityInfo 
  } = usePriestDashboardData(
    currentEntityId,
    mappedType as any,
    entityClass
  );

  const handleDiagnosticRequest = async (month: string) => {
    const entityId = isEmbedded ? entityName : (auth.currentUser?.entityId || 'default');
    const result = await dataService.getDiagnostic(entityId as string, month);
    setSelectedDiagnostic(result);
  };

  const isVisible = (title: string) => {
    if (!searchQuery) return true;
    return title.toLowerCase().includes(searchQuery.toLowerCase());
  };

  const totalCollections = useMemo(() => records.reduce((sum, r) => sum + r.collections, 0), [records]);
  const totalDisbursements = useMemo(() => records.reduce((sum, r) => sum + r.disbursements, 0), [records]);
  
  const weekdayWeekendData = useMemo(() => records.map(r => ({
    month: r.month,
    weekday: (r as any).weekdayDonations || r.collections * 0.3,
    weekend: (r as any).weekendDonations || r.collections * 0.7
  })), [records]);

  const seasonalityData = useMemo(() => records.map(r => ({
    month: r.month,
    value: (r.collections / 10000).toFixed(0)
  })), [records]);

  const seminaryDonationSources = useMemo(() => [
    { name: 'Diocesan Support', value: 35, color: '#1a472a' },
    { name: 'Parish Support', value: 25, color: '#D4AF37' },
    { name: 'Alumni Giving', value: 20, color: '#000000' },
    { name: 'Individual Donors', value: 15, color: '#6B7280' },
    { name: 'Grants', value: 5, color: '#9CA3AF' },
  ], []);

  const formationStageData = useMemo(() => [
    { stage: 'Propaedeutic', count: 15 },
    { stage: 'Philosophy', count: 35 },
    { stage: 'Theology', count: 45 },
    { stage: 'Pastoral Year', count: 12 },
    { stage: 'Deaconate', count: 8 },
  ], []);

  const attritionRiskData = useMemo(() => [
    { year: '1st Year', risk: 15, historical: 12 },
    { year: '2nd Year', risk: 8, historical: 10 },
    { year: '3rd Year', risk: 5, historical: 7 },
    { year: '4th Year', risk: 3, historical: 4 },
  ], []);

  const vocationYieldData = useMemo(() => [
    { region: 'Vicariate of Holy Family', inquiries: 45, accepted: 8 },
    { region: 'Vicariate of San Isidro Labrador', inquiries: 32, accepted: 5 },
    { region: 'Vicariate of San Pedro Apostol', inquiries: 28, accepted: 4 },
    { region: 'Vicariate of Sta. Rosa De Lima', inquiries: 15, accepted: 2 },
  ], []);

  const endowmentGrowthData = useMemo(() => [
    { year: '2021', amount: 5.2 },
    { year: '2022', amount: 5.8 },
    { year: '2023', amount: 6.5 },
    { year: '2024', amount: 7.2 },
    { year: '2025', amount: 8.1 },
  ], []);

  const vocationInterestData = useMemo(() => [
    { month: 'Jan', inquiries: 45 },
    { month: 'Feb', inquiries: 52 },
    { month: 'Mar', inquiries: 48 },
    { month: 'Apr', inquiries: 61 },
    { month: 'May', inquiries: 55 },
    { month: 'Jun', inquiries: 67 },
  ], []);

  const seminaryEnrollmentData = useMemo(() => [
    { year: '2021', students: 85 },
    { year: '2022', students: 92 },
    { year: '2023', students: 105 },
    { year: '2024', students: 118 },
    { year: '2025', students: 125 },
  ], []);

  const vocationPipelineData = useMemo(() => [
    { stage: 'Inquiry', count: 45 },
    { stage: 'Application', count: 28 },
    { stage: 'Interview', count: 18 },
    { stage: 'Accepted', count: 12 },
  ], []);

  const seminaryCostBreakdown = useMemo(() => [
    { name: 'Faculty & Staff', value: 40, color: '#1a472a' },
    { name: 'Maintenance', value: 20, color: '#D4AF37' },
    { name: 'Food & Board', value: 25, color: '#000000' },
    { name: 'Utilities', value: 15, color: '#6B7280' },
  ], []);

  const staffRatioData = useMemo(() => [
    { name: 'Full-time Faculty', count: 12 },
    { name: 'Part-time Faculty', count: 8 },
    { name: 'Spiritual Directors', count: 5 },
    { name: 'Support Staff', count: 15 },
  ], []);

  const budgetVsActualData = useMemo(() => [
    { month: 'Jan', budget: 350000, actual: 365000, variance: 15000 },
    { month: 'Feb', budget: 350000, actual: 340000, variance: -10000 },
    { month: 'Mar', budget: 380000, actual: 410000, variance: 30000 },
    { month: 'Apr', budget: 400000, actual: 425000, variance: 25000 },
    { month: 'May', budget: 380000, actual: 375000, variance: -5000 },
    { month: 'Jun', budget: 350000, actual: 360000, variance: 10000 },
  ], []);

  const seasonalExpenseSpikes = useMemo(() => [
    { event: 'Holy Week', month: 'March/April', expectedIncrease: '+25%', driver: 'Liturgical supplies, extra staff, security' },
    { event: 'Fiesta Season', month: 'May', expectedIncrease: '+40%', driver: 'Decorations, food, stipends for guest priests' },
    { event: 'Back to School', month: 'August', expectedIncrease: '+15%', driver: 'Scholarships, school supplies distribution' },
    { event: 'Christmas', month: 'December', expectedIncrease: '+35%', driver: 'Simbang Gabi expenses, bonuses, charity' },
  ], []);

  // In a real app, this would be filtered by the logged-in user's entity ID
  const entityInfo = useMemo(() => {
    if (entityName && entityType && entityClass) {
      return { name: entityName, type: entityType, class: entityClass };
    }
    return userEntityInfo;
  }, [entityName, entityType, entityClass, userEntityInfo]);

  const entityLabel = role === 'school' ? 'School' : role === 'seminary' ? 'Seminary' : 'Parish';

  if (isLoading && !isEmbedded) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-80px)]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-church-green"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-24 md:pb-12">
      {/* Welcome Greeting */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <FadeIn 
          direction="up"
          className="lg:col-span-2 bg-gradient-to-br from-[#FFFBF0] via-white to-white border-none rounded-[2.5rem] p-10 shadow-xl flex flex-col justify-center relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-gold-500/10 transition-colors duration-700"></div>
          <div className="space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 bg-gold-50 text-gold-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-gold-100 shadow-sm">
              <Sparkles size={12} />
              <span>Welcome Back</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-church-green leading-[1.1] tracking-tight">
              A warm greeting in the <br className="hidden md:block" />
              name of <span className="text-gold-600 italic">Jesus Christ.</span>
            </h2>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5 shadow-sm">
                Peace be with you, {entityInfo.name}
              </span>
            </div>
          </div>
        </FadeIn>
        
        <FadeIn 
          direction="up"
          delay={0.1}
          className="lg:col-span-2"
        >
          {/* Entity Header (Moved inside the grid for layout) */}
          <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between h-full bg-white rounded-[2.5rem] p-8 md:p-10 shadow-xl border-none relative overflow-hidden group ${isEmbedded ? 'mt-4' : ''} gap-6`}>
            <div className="absolute top-0 left-0 w-2 h-full bg-gold-500"></div>
            <div className="flex flex-col gap-2 relative z-10">
              <div className="bg-church-green/5 text-church-green px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest w-fit border border-church-green/10 mb-1">
                {entityLabel} Profile
              </div>
              <h1 className={`${isEmbedded ? 'text-2xl md:text-3xl' : 'text-3xl md:text-4xl'} font-serif font-black text-church-green tracking-tight`}>{entityInfo.name}</h1>
              <div className="flex items-center gap-3 text-[10px] md:text-xs text-gray-400 font-black uppercase tracking-[0.15em]">
                <span>{entityInfo.type}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500"></span>
                <span className="text-gold-600">{entityInfo.class}</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Financial Health Overview (Moved here) */}
      {healthScore && (
        <FadeIn 
          direction="up"
          delay={0.2}
          className="grid grid-cols-1 gap-6"
        >
          <Card className="border-none shadow-2xl bg-white overflow-hidden group relative">
            <div className="absolute top-0 left-0 w-2 h-full bg-gold-500 z-10"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-gold-500/10 transition-colors duration-700"></div>
            <CardHeader className="pb-2 relative z-20">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gold-500 text-black flex items-center justify-center shadow-lg shadow-gold-500/20">
                      <HeartPulse size={20} />
                    </div>
                    <h3 className="text-xl md:text-2xl font-black text-church-green tracking-tight uppercase">Financial Health Score</h3>
                    <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border border-emerald-100 shadow-sm">
                      <TrendingUp size={12} />
                      <span>+1.5% Trend</span>
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-gray-400 font-medium ml-13">Detailed performance analysis for {entityInfo.name}</p>
                </div>
                <div className="flex flex-col items-start sm:items-end bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Last Updated</span>
                  <span className="text-xs font-black text-church-green">March 2026</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6 relative z-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-4">
                  <div className="absolute inset-0 bg-radial-gradient from-gold-500/10 to-transparent opacity-50 blur-2xl"></div>
                  <FinancialHealthGauge 
                    score={healthScore.compositeScore} 
                    size={280} 
                    description={`Your ${entityLabel.toLowerCase()} is currently in the Optimal Zone. Keep up the good stewardship!`}
                  />
                </div>
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-5">
                    <div className="sm:col-span-2 mb-2 flex items-center justify-between">
                      <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Dimension Breakdown</h4>
                      <div className="h-px flex-1 bg-gradient-to-r from-gray-100 to-transparent mx-4"></div>
                    </div>
                    <HealthDimensionBar label="Liquidity" score={healthScore.dimensions.liquidity} weight={30} />
                    <HealthDimensionBar label="Sustainability" score={healthScore.dimensions.sustainability} weight={25} />
                    <HealthDimensionBar label="Efficiency" score={healthScore.dimensions.efficiency} weight={20} />
                    <HealthDimensionBar label="Stability" score={healthScore.dimensions.stability} weight={15} />
                    <div className="sm:col-span-2">
                      <HealthDimensionBar label="Growth" score={healthScore.dimensions.growth} weight={10} />
                    </div>
                  </div>
                  
                  <div className="mt-10 p-5 bg-gradient-to-br from-church-green/5 to-transparent rounded-3xl border border-church-green/10 flex items-start gap-5 relative overflow-hidden group/note">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-church-green/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover/note:bg-church-green/10 transition-colors"></div>
                    <div className="w-12 h-12 rounded-2xl bg-gold-500 text-black flex items-center justify-center shrink-0 shadow-xl shadow-gold-500/20 transform group-hover/note:rotate-6 transition-transform">
                      <BrainCircuit size={24} />
                    </div>
                    <div className="relative z-10">
                      <h5 className="text-[10px] font-black text-church-green uppercase tracking-[0.2em] mb-1.5">Steward's Insight</h5>
                      <p className="text-sm text-gray-600 leading-relaxed font-medium">
                        "Your {entityLabel.toLowerCase()} shows strong efficiency. However, building a larger sustainability reserve would provide better long-term stability."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      )}
      
      {/* KPIs Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {isVisible(`MONTHLY ${entityLabel.toUpperCase()} COLLECTIONS / RECEIPTS`) && (
          <FadeIn 
            direction="up"
            className="bg-white rounded-[2rem] p-8 shadow-xl border-none relative overflow-hidden group hover:-translate-y-1 transition-all duration-500"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-church-green/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-church-green/10 transition-colors"></div>
            <h3 className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase mb-3 relative z-10">Monthly {entityLabel} Collections</h3>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-church-green tracking-tighter mb-6 relative z-10 group-hover:scale-105 transition-transform origin-left duration-500 line-clamp-2">
              ₱{totalCollections.toLocaleString()}
            </div>
            <div className="flex items-center justify-between w-full mt-4 relative z-10">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg text-[10px] font-black border border-emerald-100 shadow-sm">
                  <ArrowUpRight className="w-3 h-3" /> +4.2%
                </span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">vs last month</span>
              </div>
              <button 
                onClick={() => handleDiagnosticRequest('Jan')}
                className="w-10 h-10 bg-gray-50 hover:bg-gold-500 hover:text-black rounded-xl text-church-green transition-all duration-300 flex items-center justify-center border border-gray-100 hover:border-gold-600 shadow-sm"
                title="AI Diagnostic"
              >
                <BrainCircuit size={20} />
              </button>
            </div>
          </FadeIn>
        )}
        
        {isVisible(`MONTHLY ${entityLabel.toUpperCase()} DISBURSEMENTS`) && (
          <FadeIn 
            direction="up"
            delay={0.1}
            className="bg-white rounded-[2rem] p-8 shadow-xl border-none relative overflow-hidden group hover:-translate-y-1 transition-all duration-500"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-red-500/10 transition-colors"></div>
            <h3 className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase mb-3 relative z-10">Monthly {entityLabel} Disbursements</h3>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-church-green tracking-tighter mb-6 relative z-10 group-hover:scale-105 transition-transform origin-left duration-500 line-clamp-2">
              ₱{totalDisbursements.toLocaleString()}
            </div>
            <div className="flex items-center gap-2 relative z-10">
              <span className="flex items-center gap-1 bg-red-50 text-red-700 px-2.5 py-1 rounded-lg text-[10px] font-black border border-red-100 shadow-sm">
                <ArrowUp className="w-3 h-3" /> +1.2%
              </span>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">vs last month</span>
            </div>
          </FadeIn>
        )}

        {isVisible('CLASSIFICATION') && (
          <FadeIn 
            direction="up"
            delay={0.2}
            className="bg-white rounded-[2rem] p-8 shadow-xl border-none relative overflow-hidden group hover:-translate-y-1 transition-all duration-500 flex flex-col justify-center"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-gold-500/10 transition-colors"></div>
            <h3 className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase mb-3 relative z-10">Classification</h3>
            <div className="text-5xl md:text-7xl font-black text-gold-500 tracking-tighter relative z-10 group-hover:scale-110 transition-transform origin-left duration-500">{entityInfo.class}</div>
          </FadeIn>
        )}
      </div>


      {/* Analytics Toggle (Line + Text) */}
      <div className="relative flex justify-center py-6">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-[#E2E8F0]"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="bg-church-light px-6 text-[11px] font-bold text-[#94A3B8] uppercase tracking-[0.4em]">{entityLabel} Analytics</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-12 overflow-x-auto pb-4 scrollbar-hide">
        <div className="inline-flex bg-black rounded-full p-2 min-w-max md:w-full max-w-6xl items-center shadow-2xl border border-white/5">
          <button
            onClick={() => setAnalyticsView("descriptive")}
            className={`flex-1 rounded-full text-[10px] md:text-xs font-black transition-all uppercase tracking-[0.2em] whitespace-nowrap ${
              analyticsView === "descriptive" 
                ? "bg-white text-gold-600 py-4 md:py-6 px-6 md:px-10 shadow-xl -my-2 -mx-2 z-10 scale-[1.02]" 
                : "bg-transparent text-gray-500 hover:text-gray-300 py-2 md:py-3 px-6 md:px-10"
            }`}
          >
            Descriptive
          </button>
          <button
            onClick={() => setAnalyticsView("health")}
            className={`flex-1 rounded-full text-[10px] md:text-xs font-black transition-all uppercase tracking-[0.2em] whitespace-nowrap ${
              analyticsView === "health" 
                ? "bg-white text-gold-600 py-4 md:py-6 px-6 md:px-10 shadow-xl -my-2 -mx-2 z-10 scale-[1.02]" 
                : "bg-transparent text-gray-500 hover:text-gray-300 py-2 md:py-3 px-6 md:px-10"
            }`}
          >
            Diagnostic
          </button>
          <button
            onClick={() => setAnalyticsView("predictive")}
            className={`flex-1 rounded-full text-[10px] md:text-xs font-black transition-all uppercase tracking-[0.2em] whitespace-nowrap ${
              analyticsView === "predictive" 
                ? "bg-white text-gold-600 py-4 md:py-6 px-6 md:px-10 shadow-xl -my-2 -mx-2 z-10 scale-[1.02]" 
                : "bg-transparent text-gray-500 hover:text-gray-300 py-2 md:py-3 px-6 md:px-10"
            }`}
          >
            Predictive
          </button>
          <button
            onClick={() => setAnalyticsView("prescriptive")}
            className={`flex-1 rounded-full text-[10px] md:text-xs font-black transition-all uppercase tracking-[0.2em] whitespace-nowrap ${
              analyticsView === "prescriptive" 
                ? "bg-white text-gold-600 py-4 md:py-6 px-6 md:px-10 shadow-xl -my-2 -mx-2 z-10 scale-[1.02]" 
                : "bg-transparent text-gray-500 hover:text-gray-300 py-2 md:py-3 px-6 md:px-10"
            }`}
          >
            Prescriptive
          </button>
        </div>
      </div>

      {/* Diagnostic View Content */}
      {analyticsView === 'health' && healthScore && (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-200">
              <h3 className="text-xl md:text-2xl font-bold text-church-green mb-6">Recommendations to Improve Score</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                    <TrendingUp size={20} />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Boost Growth</h4>
                  <p className="text-xs text-gray-500">Implement a recurring digital giving program to stabilize monthly contributions.</p>
                </div>
                <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
                    <ArrowUpDown size={20} />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Optimize Liquidity</h4>
                  <p className="text-xs text-gray-500">Review non-essential disbursements to increase cash-on-hand ratio.</p>
                </div>
                <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center mb-4">
                    <Info size={20} />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Enhance Stability</h4>
                  <p className="text-xs text-gray-500">Diversify income sources beyond Sunday collections to reduce seasonality impact.</p>
                </div>
              </div>
            </div>

            <div className="bg-church-green rounded-3xl p-6 md:p-8 shadow-sm text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <HeartPulse size={120} />
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gold-400 uppercase tracking-wide mb-2">Steward's Insights</h3>
                <p className="text-sm text-white/60 mb-6">Personalized for your {entityLabel.toLowerCase()}</p>
                
                <div className="bg-white/10 p-5 rounded-2xl border border-white/10 mb-6">
                  <p className="text-sm leading-relaxed italic">
                    "Your {entityLabel.toLowerCase()} shows strong efficiency in resource management. However, building a larger sustainability reserve would provide better long-term stability."
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                      <TrendingUp size={14} />
                    </div>
                    <p className="text-xs text-white/80">Efficiency score is in the top 15% of the diocese.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 flex-shrink-0">
                      <AlertTriangle size={14} />
                    </div>
                    <p className="text-xs text-white/80">Growth has slowed slightly compared to the previous semester.</p>
                  </div>
                </div>

                <button 
                  onClick={() => handleDiagnosticRequest('Jan')}
                  className="w-full mt-8 bg-gold-500 hover:bg-gold-600 text-church-green font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-gold-500/20"
                >
                  <BrainCircuit size={20} />
                  Analyze Root Causes
                </button>
              </div>
            </div>
          </div>

          {/* Budget vs Actual Disbursements */}
          {isVisible('Budget vs Actual Disbursements') && (
            <Card className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-200">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-xl md:text-2xl font-bold text-church-green">Budget vs Actual Disbursements</CardTitle>
                <p className="text-sm text-gray-500">Variance analysis of planned vs actual expenses</p>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <div className="h-[320px] md:h-[380px] lg:h-[420px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={budgetVsActualData} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={true} stroke="#E5E7EB" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `${value / 1000}k`} />
                      <Tooltip formatter={(value) => `₱${value.toLocaleString()}`} />
                      <Legend verticalAlign="top" height={36} />
                      <Bar dataKey="budget" name="Budgeted" fill="#9CA3AF" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="actual" name="Actual" fill="#059669" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Diagnostic Overlay */}
      <AnimatePresence>
        {selectedDiagnostic && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="max-w-2xl w-full relative">
              <button 
                onClick={() => setSelectedDiagnostic(null)}
                className="absolute -top-12 right-0 p-2 text-white hover:bg-white/20 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
              <DiagnosticCard diagnostic={selectedDiagnostic} />
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Charts Area */}
      {analyticsView === 'descriptive' && (
        <>
          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {isVisible('Monthly Collections vs Disbursements') && (
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 lg:col-span-2">
                <h3 className="text-2xl font-bold text-church-green mb-8">Monthly Collections vs Disbursements</h3>
                <div className="h-[320px] md:h-[380px] lg:h-[420px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={records} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={true} stroke="#E5E7EB" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `${value / 1000}k`} />
                      <Area type="monotone" dataKey="collections" fill="#F3E5AB" stroke="none" fillOpacity={0.6} />
                      <Line type="monotone" dataKey="collections" stroke="#000000" strokeWidth={3} dot={{ r: 4, fill: '#000000' }} />
                      <Line type="monotone" dataKey="disbursements" stroke="#6B7280" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {role === 'seminary' ? (
              isVisible('Donation Sources Breakdown') && (
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
                  <h3 className="text-xl font-bold text-church-green mb-8">Donation Sources Breakdown</h3>
                  <div className="h-[320px] md:h-[380px] lg:h-[420px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={seminaryDonationSources}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {seminaryDonationSources.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36}/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )
            ) : (
              isVisible('Weekday vs weekend donations') && (
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
                  <h3 className="text-xl font-bold text-church-green mb-8">Weekday vs weekend donations</h3>
                  <div className="h-[320px] md:h-[380px] lg:h-[420px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weekdayWeekendData} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={true} stroke="#E5E7EB" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `${value / 1000}k`} />
                        <Bar dataKey="weekend" fill="#000000" radius={[2, 2, 0, 0]} barSize={12} />
                        <Bar dataKey="weekday" fill="#D4AF37" radius={[2, 2, 0, 0]} barSize={12} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Detailed Disbursement Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {isVisible('Disbursement Breakdown') && (
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
                <h3 className="text-2xl font-bold text-church-green mb-8">Disbursement Breakdown</h3>
                <div className="h-[320px] md:h-[380px] lg:h-[420px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={records} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={true} stroke="#E5E7EB" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `${value / 1000}k`} />
                      <Tooltip formatter={(value) => `₱${value.toLocaleString()}`} />
                      <Legend verticalAlign="top" height={36} />
                      <Bar dataKey="expenses_parish" name="Parish Expenses" stackId="a" fill="#1a472a" radius={[0, 0, 0, 0]} />
                      <Bar dataKey="expenses_pastoral" name="Pastoral Expenses" stackId="a" fill="#D4AF37" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {isVisible('Top Disbursement Categories') && (
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
                <h3 className="text-2xl font-bold text-church-green mb-8">Top Disbursement Categories</h3>
                <div className="h-[320px] md:h-[380px] lg:h-[420px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { category: 'Salaries & Wages', amount: 850000, percentage: 35 },
                      { category: 'Utilities', amount: 420000, percentage: 17 },
                      { category: 'Pastoral Programs', amount: 380000, percentage: 16 },
                      { category: 'Maintenance', amount: 310000, percentage: 13 },
                      { category: 'Charitable Works', amount: 240000, percentage: 10 },
                      { category: 'Other', amount: 220000, percentage: 9 },
                    ]} layout="vertical" margin={{ top: 10, right: 16, left: 56, bottom: 12 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E5E7EB" />
                      <XAxis type="number" hide />
                      <YAxis dataKey="category" type="category" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 11 }} width={100} />
                      <Tooltip formatter={(value) => `₱${value.toLocaleString()}`} cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
                      <Bar dataKey="amount" fill="#1a472a" radius={[0, 6, 6, 0]} barSize={25}>
                        {[
                          { category: 'Salaries & Wages', amount: 850000, percentage: 35 },
                          { category: 'Utilities', amount: 420000, percentage: 17 },
                          { category: 'Pastoral Programs', amount: 380000, percentage: 16 },
                          { category: 'Maintenance', amount: 310000, percentage: 13 },
                          { category: 'Charitable Works', amount: 240000, percentage: 10 },
                          { category: 'Other', amount: 220000, percentage: 9 },
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#1a472a' : index === 1 ? '#2d5a27' : '#D4AF37'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          {/* Detailed Collections Analytics */}
          {isVisible('Collections Breakdown') && (
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
              <h3 className="text-2xl font-bold text-church-green mb-8">Collections Breakdown</h3>
              <div className="h-[320px] md:h-[380px] lg:h-[420px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={records} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={true} stroke="#E5E7EB" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `${value / 1000}k`} />
                    <Tooltip formatter={(value) => `₱${value.toLocaleString()}`} />
                    <Legend verticalAlign="top" height={36} />
                    <Bar dataKey="collections_mass" name="Mass Collections" stackId="a" fill="#1a472a" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="sacraments_rate" name="Sacraments" stackId="a" fill="#D4AF37" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="collections_other" name="Other Collections" stackId="a" fill="#6B7280" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Seasonality Section */}
          {isVisible('Seasonality Trends') && (
            <div className="bg-church-green rounded-3xl p-6 md:p-10 shadow-xl overflow-hidden">
              <div className="mb-8">
                <h3 className="text-[10px] md:text-sm font-bold text-gold-500 tracking-wider uppercase mb-2">SEASONALITY</h3>
                <h2 className="text-2xl md:text-3xl font-bold text-white">Seasonality Trends</h2>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                <div className="lg:col-span-2 h-[280px] md:h-[320px] lg:h-[360px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={seasonalityData} margin={{ top: 10, right: 16, left: 16, bottom: 12 }}>
                      <defs>
                        <linearGradient id="colorSeasonality" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#FFFFFF', fontSize: 10, fontWeight: 'bold' }} dy={10} />
                      <Area type="monotone" dataKey="value" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#colorSeasonality)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
                  {role === 'seminary' ? (
                    <>
                      <div className="bg-church-green-dark rounded-2xl p-4 md:p-6">
                        <h4 className="text-gold-500 text-[10px] md:text-sm font-bold mb-1">Highlight</h4>
                        <p className="text-white font-bold text-xs md:text-base">Enrollment Peak (+42%)</p>
                      </div>
                      <div className="bg-church-green-dark rounded-2xl p-4 md:p-6">
                        <h4 className="text-gold-500 text-[10px] md:text-sm font-bold mb-1">Highlight</h4>
                        <p className="text-white font-bold text-xs md:text-base">Seminary Day (+15%)</p>
                      </div>
                      <div className="bg-church-green-dark rounded-2xl p-4 md:p-6">
                        <h4 className="text-gold-500 text-[10px] md:text-sm font-bold mb-1">Highlight</h4>
                        <p className="text-white font-bold text-xs md:text-base">Graduation Month (+28%)</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="bg-church-green-dark rounded-2xl p-4 md:p-6">
                        <h4 className="text-gold-500 text-[10px] md:text-sm font-bold mb-1">Highlight</h4>
                        <p className="text-white font-bold text-xs md:text-base">Christmas Uplift (+42%)</p>
                      </div>
                      <div className="bg-church-green-dark rounded-2xl p-4 md:p-6">
                        <h4 className="text-gold-500 text-[10px] md:text-sm font-bold mb-1">Highlight</h4>
                        <p className="text-white font-bold text-xs md:text-base">Lent/Holy Week (+12%)</p>
                      </div>
                      <div className="bg-church-green-dark rounded-2xl p-4 md:p-6">
                        <h4 className="text-gold-500 text-[10px] md:text-sm font-bold mb-1">Highlight</h4>
                        <p className="text-white font-bold text-xs md:text-base">Patronal Fiestas (+24%)</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Additional Seminary Descriptive Chart */}
          {role === 'seminary' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {isVisible('Student Enrollment Trends') && (
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
                    <h3 className="text-2xl font-bold text-church-green mb-8">Student Enrollment Trends</h3>
                    <div className="h-[320px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={seminaryEnrollmentData} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={true} stroke="#E5E7EB" />
                          <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                          <Bar dataKey="students" fill="#1a472a" radius={[6, 6, 0, 0]} barSize={40} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {isVisible('Operational Cost Breakdown') && (
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
                    <h3 className="text-2xl font-bold text-church-green mb-8">Operational Cost Breakdown</h3>
                    <div className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={seminaryCostBreakdown}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {seminaryCostBreakdown.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend verticalAlign="bottom" height={36}/>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}
              </div>

              {isVisible('Staff-to-Seminarian Ratio') && (
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
                  <h3 className="text-2xl font-bold text-church-green mb-8">Staff & Faculty Distribution</h3>
                  <div className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={staffRatioData} layout="vertical" margin={{ top: 10, right: 30, left: 120, bottom: 12 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={false} stroke="#E5E7EB" />
                        <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                        <Bar dataKey="count" fill="#D4AF37" radius={[0, 4, 4, 0]} barSize={30} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {isVisible('Formation Stage Breakdown') && (
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
                  <h3 className="text-2xl font-bold text-church-green mb-8">Formation Stage Breakdown</h3>
                  <div className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={formationStageData} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={true} stroke="#E5E7EB" />
                        <XAxis dataKey="stage" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                        <Bar dataKey="count" fill="#1a472a" radius={[6, 6, 0, 0]} barSize={40} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Donation Trends */}
          {isVisible('Donation Trends') && (
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
              <h3 className="text-2xl font-bold text-church-green mb-8">Donation Trends</h3>
              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={records} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#E5E7EB" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `${value / 1000}k`} />
                    <Area type="monotone" dataKey="collections" fill="#F3E5AB" stroke="none" />
                    <Line type="monotone" dataKey="collections" stroke="#000000" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </>
      )}

      {analyticsView === 'predictive' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {role === 'seminary' ? (
            <>
              {isVisible('Vocation Pipeline Forecast') && (
                <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-200 lg:col-span-2">
                  <h3 className="text-xl md:text-2xl font-bold text-church-green mb-8">Vocation Pipeline Forecast (Next Academic Year)</h3>
                  <div className="h-[320px] md:h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={vocationPipelineData} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={true} stroke="#E5E7EB" />
                        <XAxis dataKey="stage" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10 }} />
                        <Bar dataKey="count" fill="#D4AF37" radius={[6, 6, 0, 0]} barSize={window.innerWidth < 768 ? 30 : 50} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {isVisible('Attrition Risk by Year') && (
                <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-200 lg:col-span-1">
                  <h3 className="text-xl md:text-2xl font-bold text-church-green mb-8">Attrition Risk by Year</h3>
                  <div className="h-[280px] md:h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={attritionRiskData} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={true} stroke="#E5E7EB" />
                        <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10 }} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="risk" name="Current Risk %" fill="#EA4335" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="historical" name="Historical Avg %" fill="#9CA3AF" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {isVisible('Vocation Yield by Region') && (
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 lg:col-span-2">
                  <h3 className="text-2xl font-bold text-church-green mb-8">Vocation Yield by Region</h3>
                  <div className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={vocationYieldData} margin={{ top: 10, right: 16, left: 12, bottom: 32 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={true} stroke="#E5E7EB" />
                        <XAxis dataKey="region" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="inquiries" name="Inquiries" fill="#1a472a" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="accepted" name="Accepted" fill="#D4AF37" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {isVisible('Endowment Growth Forecast') && (
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 lg:col-span-1">
                  <h3 className="text-2xl font-bold text-church-green mb-8">Endowment Growth (₱M)</h3>
                  <div className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={endowmentGrowthData} margin={{ top: 10, right: 16, left: 12, bottom: 12 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#E5E7EB" />
                        <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="amount" stroke="#1a472a" fill="#1a472a" fillOpacity={0.1} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {isVisible('Vocation Interest Trends') && (
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 lg:col-span-1">
                  <h3 className="text-2xl font-bold text-church-green mb-8">Vocation Interest Trends</h3>
                  <div className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={vocationInterestData} margin={{ top: 10, right: 16, left: 12, bottom: 12 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#E5E7EB" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                        <Tooltip />
                        <Line type="monotone" dataKey="inquiries" name="Monthly Inquiries" stroke="#1a472a" strokeWidth={3} dot={{ r: 4, fill: '#1a472a' }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {isVisible('Forecasted monthly collections') && (
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 lg:col-span-2">
                  <h3 className="text-2xl font-bold text-church-green mb-8">Forecasted monthly collections (next 3–6 months)</h3>
                  <div className="h-[420px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={records.slice(0, 6)} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#E5E7EB" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `${value / 1000}k`} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="collections" name="Actual Collections" fill="#1a472a" radius={[4, 4, 0, 0]} barSize={40} />
                        <Line type="monotone" dataKey="collections" name="Forecast" stroke="#D4AF37" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4, fill: '#D4AF37' }} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {isVisible('Forecasted monthly disbursements') && (
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 lg:col-span-2">
                  <h3 className="text-2xl font-bold text-church-green mb-8">Forecasted monthly disbursements (next 3–6 months)</h3>
                  <div className="h-[420px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={records.slice(0, 6)} margin={{ top: 10, right: 16, left: 12, bottom: 16 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#E5E7EB" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `${value / 1000}k`} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="disbursements" name="Actual Disbursements" fill="#6B7280" radius={[4, 4, 0, 0]} barSize={40} />
                        <Line type="monotone" dataKey="disbursements" name="Forecast" stroke="#EA4335" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4, fill: '#EA4335' }} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </>
          )}

          {isVisible('Alerts') && (
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
              <h3 className="text-2xl font-bold text-church-green mb-8">Alerts</h3>
              
              <div className="space-y-4">
                <div className="bg-orange-500 rounded-xl p-5 flex gap-4">
                  <AlertTriangle className="w-6 h-6 text-white flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-white text-sm">Projected Deficit Months</h4>
                    <p className="text-white/90 text-sm font-medium mt-1">Watch: January</p>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-xl p-5">
                  <h4 className="font-medium text-gray-500 text-xs mb-1">Inflation Note</h4>
                  <p className="text-church-green text-sm font-medium">Disbursements forecast assumes +1.2% monthly increase.</p>
                </div>

                <div className="border border-gray-200 rounded-xl p-5">
                  <h4 className="font-medium text-gray-500 text-xs mb-1">Event Spikes</h4>
                  <p className="text-church-green text-sm font-medium">Expected uplift during {entityLabel.toLowerCase()} fiestas and major holidays.</p>
                </div>
              </div>
            </div>
          )}

          {isVisible('Seasonal Expense Spikes') && (
            <Card className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-200 lg:col-span-3">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-xl md:text-2xl font-bold text-church-green">Seasonal Expense Spikes</CardTitle>
                <p className="text-sm text-gray-500">Expected increases in disbursements during key events</p>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {seasonalExpenseSpikes.map((spike, index) => (
                    <div key={index} className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-gray-900 text-sm">{spike.event}</h4>
                        <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded-full">{spike.expectedIncrease}</span>
                      </div>
                      <p className="text-xs text-church-green font-medium mb-2">{spike.month}</p>
                      <p className="text-xs text-gray-500">{spike.driver}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {analyticsView === 'prescriptive' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {role === 'seminary' ? (
            isVisible('Seminary Strategic Recommendations') && (
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-200 lg:col-span-2">
                <h3 className="text-xl md:text-2xl font-bold text-church-green mb-8">Seminary Strategic Recommendations</h3>
                
                <div className="space-y-4">
                  <div className="bg-church-green-dark rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                      Development
                    </div>
                    <h4 className="text-white font-bold mb-2 text-sm md:text-base">Donor Engagement Strategy</h4>
                    <p className="text-gray-400 text-xs md:text-sm">
                      Launch "Legacy of Faith" endowment campaign targeting major alumni donors. Expected yield: ₱15M over 24 months.
                    </p>
                  </div>

                  <div className="bg-church-green-dark rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-4 right-4 bg-amber-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                      Academic
                    </div>
                    <h4 className="text-white font-bold mb-2 text-sm md:text-base">Faculty Development Plan</h4>
                    <p className="text-gray-400 text-xs md:text-sm">
                      Sponsor 2 faculty members for advanced degrees in Rome to meet upcoming accreditation requirements.
                    </p>
                  </div>

                  <div className="bg-church-green-dark rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-4 right-4 bg-rose-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                      Recruitment
                    </div>
                    <h4 className="text-white font-bold mb-2 text-sm md:text-base">Vocation Outreach Expansion</h4>
                    <p className="text-gray-400 text-xs md:text-sm">
                      Establish permanent campus ministry presence in top 3 feeder colleges to increase inquiry-to-application conversion by 15%.
                    </p>
                  </div>
                </div>
              </div>
            )
          ) : (
            isVisible(`${entityLabel}-specific cost-saving recommendations`) && (
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-200 lg:col-span-2">
                <h3 className="text-xl md:text-2xl font-bold text-church-green mb-8">{entityLabel}-specific cost-saving recommendations</h3>
                
                <div className="space-y-4">
                  <div className="bg-church-green-dark rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                      High Impact
                    </div>
                    <h4 className="text-white font-bold mb-2 text-sm md:text-base">Utilities: reduce peak usage</h4>
                    <p className="text-gray-400 text-xs md:text-sm">
                      Target ₱18,000 / month reduction through LED retrofits, HVAC scheduling, and turning off non-critical lighting outside Mass times.
                    </p>
                  </div>

                  <div className="bg-church-green-dark rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-4 right-4 bg-amber-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                      Score
                    </div>
                    <h4 className="text-white font-bold mb-2 text-sm md:text-base">Sustainability score lift</h4>
                    <p className="text-gray-400 text-xs md:text-sm">
                      Improve tracking cadence, weekly cash log - monthly reconciliation; create a quarterly maintenance plan to prevent sudden repairs.
                    </p>
                  </div>

                  <div className="bg-church-green-dark rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-4 right-4 bg-rose-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                      Classification
                    </div>
                    <h4 className="text-white font-bold mb-2 text-sm md:text-base">Qualification steps (Class upgrade)</h4>
                    <p className="text-gray-400 text-xs md:text-sm">
                      To qualify for a higher classification: maintain ≥3 consecutive months of positive net collections, formalize event fundraising calendar, and document disbursement controls.
                    </p>
                  </div>

                  <div className="bg-church-green-dark rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-4 right-4 bg-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                      Disbursements
                    </div>
                    <h4 className="text-white font-bold mb-2 text-sm md:text-base">Optimize Pastoral Expenses</h4>
                    <p className="text-gray-400 text-xs md:text-sm">
                      Review pastoral program spending. Consider consolidating material purchases across ministries to achieve bulk discounts and reduce overall pastoral disbursements by 5-8%.
                    </p>
                  </div>

                  <div className="bg-church-green-dark rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-4 right-4 bg-purple-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                      Disbursements
                    </div>
                    <h4 className="text-white font-bold mb-2 text-sm md:text-base">Vendor Management & Negotiation</h4>
                    <p className="text-gray-400 text-xs md:text-sm">
                      Renegotiate contracts with regular suppliers (e.g., liturgical supplies, maintenance services) annually. Seek diocesan-approved vendors for potential volume discounts.
                    </p>
                  </div>
                </div>
              </div>
            )
          )}

          <div className="space-y-6">
            {isVisible('Next Steps') && (
              <div className="bg-church-green rounded-3xl p-8 shadow-sm">
                <h3 className="text-2xl font-bold text-white mb-6">Next Steps</h3>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-5">
                    <h4 className="font-bold text-church-green text-sm mb-1">Sustainability score</h4>
                    <p className="text-gray-500 text-xs">Adopt monthly stewardship review with a simple dashboard printout.</p>
                  </div>

                  <div className="bg-white rounded-xl p-5">
                    <h4 className="font-bold text-church-green text-sm mb-1">Classification upgrade</h4>
                    <p className="text-gray-500 text-xs">Prioritize 3-month surplus streak + documented controls.</p>
                  </div>

                  <div className="bg-white rounded-xl p-5">
                    <h4 className="font-bold text-church-green text-sm mb-1">Data Isolation</h4>
                    <p className="text-gray-500 text-xs">You can only view your {entityLabel.toLowerCase()} analytics in this interface.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {isVisible(`Seasonal effects (${entityLabel.toLowerCase()} events)`) && (
            <div className="bg-church-green rounded-3xl p-8 shadow-sm lg:col-span-1">
              <h3 className="text-2xl font-bold text-white mb-6">Seasonal effects ({entityLabel.toLowerCase()} events)</h3>
              
              <div className="space-y-4">
                <div className="bg-church-green-dark rounded-xl p-5">
                  <h4 className="text-gold-500 text-xs font-bold mb-1">Highlight</h4>
                  <h5 className="text-white font-bold text-sm mb-1">Fiesta month impact</h5>
                  <p className="text-gray-400 text-xs">Plan for volunteer staffing + offerings uplift during {entityLabel.toLowerCase()} celebrations</p>
                </div>

                <div className="bg-church-green-dark rounded-xl p-5">
                  <h4 className="text-gold-500 text-xs font-bold mb-1">Holiday</h4>
                  <h5 className="text-white font-bold text-sm mb-1">Christmas & Holy Week</h5>
                  <p className="text-gray-400 text-xs">Strengthen logistics for increased attendance and second collections.</p>
                </div>

                <div className="bg-church-green-dark rounded-xl p-5">
                  <h4 className="text-gold-500 text-xs font-bold mb-1">Attendance</h4>
                  <h5 className="text-white font-bold text-sm mb-1">Stable trend (no external comparisons)</h5>
                  <p className="text-gray-400 text-xs">Track weekly headcount to connect attendance giving.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <StewardChatbot currentEntityId={currentEntityId || undefined} />
    </div>
  );
}
