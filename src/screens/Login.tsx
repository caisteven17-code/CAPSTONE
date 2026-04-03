import React, { useState } from 'react';
import { Shield, Eye, EyeOff, LogIn } from 'lucide-react';
import { Footer } from '../components/layout/Footer';
import { auth } from '../firebase';

interface LoginProps {
  onLogin: (role: 'bishop' | 'admin' | 'priest' | 'school' | 'seminary') => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Local authentication mock
      let displayName = email.split('@')[0];
      let role: any = 'priest';
      
      const lowerEmail = email.toLowerCase();
      
      // Predefined accounts for testing
      if (lowerEmail === 'bishop@diocese.com') {
        displayName = 'San Pablo Cathedral';
        role = 'bishop';
      } else if (lowerEmail === 'parish@church.com') {
        displayName = 'San Isidro Labrador (Biñan)';
        role = 'priest';
      } else if (lowerEmail === 'seminary@church.com') {
        displayName = "St. Peter's College Seminary";
        role = 'seminary';
      } else if (lowerEmail === 'school@church.com') {
        displayName = 'Liceo de San Pablo';
        role = 'school';
      } else {
        // Default role assignment based on email for other accounts
        if (lowerEmail.includes('bishop')) role = 'bishop';
        else if (lowerEmail.includes('admin') || lowerEmail.includes('diocese')) role = 'admin';
        else if (lowerEmail.includes('school')) role = 'school';
        else if (lowerEmail.includes('seminary')) role = 'seminary';
      }

      const user = {
        uid: Math.random().toString(36).substr(2, 9),
        email: email,
        displayName: displayName,
      };

      const userData = {
        ...user,
        role: role,
        status: 'active'
      };

      localStorage.setItem('currentUser', JSON.stringify(userData));
      onLogin(role);
    } catch (err: any) {
      console.error('Login error:', err);
      setError('Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans">
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-church-green leading-tight mb-6">
            Legacy of <span className="text-[#D4AF37]">Faith</span>,<br />
            Precision of <span className="text-[#D4AF37]">Data</span>.
          </h1>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-gray-300 w-32"></div>
            <p className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">
              Accountability • Transparency • Responsibility
            </p>
            <div className="h-px bg-gray-300 w-32"></div>
          </div>
          
          <div className="max-w-lg mx-auto text-left">
            <p className="text-gray-600 leading-relaxed font-medium text-center">
              The next generation of ecclesiastical stewardship.<br />
              Diocese Financial Analytics System.
            </p>
          </div>
        </div>

        {/* Login Card */}
        <div className="w-full max-w-2xl bg-church-green rounded-[2rem] p-12 shadow-2xl">
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 border-2 border-[#D4AF37] rounded-2xl flex items-center justify-center mb-6">
              <Shield className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-white mb-2">Ecclesiastical Portal</h2>
            <p className="text-gray-400 text-sm">Secure Access for The Diocese of San Pablo</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6 max-w-md mx-auto">
            <div className="space-y-4">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Credentials</p>
              
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-church-green-dark border border-church-green rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-colors"
                  required
                  disabled={isLoading}
                />
              </div>
              
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-church-green-dark border border-church-green rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-colors pr-10"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              
              <div className="flex justify-end">
                <a href="#" className="text-sm text-[#D4AF37] hover:text-[#B5952F] transition-colors">
                  Forgot Password?
                </a>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 text-center">Quick Launch (Development)</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => { setEmail('bishop@diocese.com'); setPassword('password'); }}
                  className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold text-white transition-colors"
                >
                  Bishop Account
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail('parish@church.com'); setPassword('password'); }}
                  className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold text-white transition-colors"
                >
                  Parish Account
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail('school@church.com'); setPassword('password'); }}
                  className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold text-white transition-colors"
                >
                  School Account
                </button>
                <button
                  type="button"
                  onClick={() => { setEmail('seminary@church.com'); setPassword('password'); }}
                  className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold text-white transition-colors"
                >
                  Seminary Account
                </button>
              </div>
            </div>

            <div className="mt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#D4AF37] hover:bg-[#B5952F] text-[#1A1A1A] font-bold py-3.5 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? 'Processing...' : (
                  <>
                    <LogIn className="w-5 h-5" />
                    Login
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}

