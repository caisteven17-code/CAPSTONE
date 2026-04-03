'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { TopNav } from '../components/layout/TopNav';
import { Footer } from '../components/layout/Footer';
import { auth } from '../firebase';
import { BottomNav } from '../components/ui/BottomNav';
import { Sidebar } from '../components/layout/Sidebar';
import type { Role, Timeframe } from '../types';

const BishopDashboard = dynamic(
  () => import('../screens/BishopDashboard').then((mod) => mod.BishopDashboard),
  { ssr: false }
);
const PriestDashboard = dynamic(
  () => import('../screens/PriestDashboard').then((mod) => mod.PriestDashboard),
  { ssr: false }
);
const Settings = dynamic(
  () => import('../screens/Settings').then((mod) => mod.Settings),
  { ssr: false }
);
const Login = dynamic(
  () => import('../screens/Login').then((mod) => mod.Login),
  { ssr: false }
);
const Home = dynamic(
  () => import('../screens/Home').then((mod) => mod.Home),
  { ssr: false }
);
const Projects = dynamic(
  () => import('../screens/Projects').then((mod) => mod.Projects),
  { ssr: false }
);
const AITwin = dynamic(
  () => import('../screens/AITwin').then((mod) => mod.AITwin),
  { ssr: false }
);

export default function Page() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [role, setRole] = useState<Role>('bishop');
  const [activeTab, setActiveTab] = useState('home');
  const [timeframe, setTimeframe] = useState<Timeframe>('6m');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user: any) => {
      if (user) {
        setRole(user.role as Role);
        setIsAuthenticated(true);
        
        // Set default tab based on role if it's the first load
        if (activeTab === 'home') {
          if (user.role === 'priest') setActiveTab('parish');
          else if (user.role === 'school') setActiveTab('school');
          else if (user.role === 'seminary') setActiveTab('seminaries');
        }
      } else {
        setIsAuthenticated(false);
        setRole('bishop');
        setActiveTab('home');
      }
      setIsAuthReady(true);
    });

    return () => unsubscribe();
  }, [activeTab]);

  const handleLogin = (loggedInRole: Role) => {
    setRole(loggedInRole);
    setIsAuthenticated(true);
    
    // Set default tab based on role
    if (loggedInRole === 'priest') {
      setActiveTab('parish');
    } else if (loggedInRole === 'school') {
      setActiveTab('school');
    } else if (loggedInRole === 'seminary') {
      setActiveTab('seminaries');
    } else {
      setActiveTab('home');
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      setIsAuthenticated(false);
      setRole('bishop');
      setActiveTab('home');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (!isAuthReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-church-light">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-church-green"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    if (activeTab === 'settings') {
      return <Settings onBack={() => setActiveTab('home')} onLogout={handleLogout} role={role} onNavigate={(page) => setActiveTab(page)} />;
    }

    if (activeTab === 'home') {
      if (role === 'bishop' || role === 'admin') {
        return <Home onNavigate={(page) => setActiveTab(page)} />;
      } else {
        // Redirect non-bishop roles to their respective dashboards if they somehow land on 'home'
        if (role === 'priest') return <PriestDashboard role="priest" />;
        if (role === 'school') return <PriestDashboard role="school" />;
        if (role === 'seminary') return <PriestDashboard role="seminary" />;
      }
    }

    if (role === 'bishop' || role === 'admin') {
      switch (activeTab) {
        case 'dashboard':
        case 'parish':
          return <BishopDashboard initialEntityType="Parishes" timeframe={timeframe} searchQuery={searchQuery} onSearchChange={setSearchQuery} />;
        case 'seminaries':
          return <BishopDashboard initialEntityType="Seminaries" timeframe={timeframe} searchQuery={searchQuery} onSearchChange={setSearchQuery} />;
        case 'school':
          return <BishopDashboard initialEntityType="Diocesan Schools" timeframe={timeframe} searchQuery={searchQuery} onSearchChange={setSearchQuery} />;
        case 'projects':
          return <Projects role={role} />;
        case 'aitwin':
          return <AITwin />;
        default:
          return (
            <div className="flex items-center justify-center h-[calc(100vh-80px)]">
              <p className="text-church-grey">Content for {activeTab} is under construction.</p>
            </div>
          );
      }
    } else {
      switch (activeTab) {
        case 'dashboard':
        case 'parish':
          return <PriestDashboard role="priest" timeframe={timeframe} searchQuery={searchQuery} onSearchChange={setSearchQuery} />;
        case 'seminaries':
          return <PriestDashboard role="seminary" timeframe={timeframe} searchQuery={searchQuery} onSearchChange={setSearchQuery} />;
        case 'school':
          return <PriestDashboard role="school" timeframe={timeframe} searchQuery={searchQuery} onSearchChange={setSearchQuery} />;
        case 'projects':
          return <Projects role={role} />;
        case 'aitwin':
          return <AITwin />;
        default:
          return (
            <div className="flex items-center justify-center h-[calc(100vh-80px)]">
              <p className="text-church-grey">Content for {activeTab} is under construction.</p>
            </div>
          );
      }
    }
  };

  const isDioceseAccess = role === 'bishop' || role === 'admin';

  return (
    <div className="flex min-h-screen bg-church-light font-sans">
      {isDioceseAccess && (
        <Sidebar activeTab={activeTab} onNavigate={setActiveTab} role={role} />
      )}
      
      <div className="flex flex-col flex-1 min-w-0 overflow-y-auto">
        <TopNav 
          onNavigate={(page) => setActiveTab(page)} 
          role={role} 
          currentPage={activeTab} 
          timeframe={timeframe}
          onTimeframeChange={setTimeframe}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <main className="flex-1 pb-20 md:pb-0">
          {renderContent()}
        </main>
        <Footer />
      </div>
      
      <BottomNav activeTab={activeTab} onNavigate={setActiveTab} />
    </div>
  );
}
