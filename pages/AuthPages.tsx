
import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { authService } from '../services/auth';
import { Button, Card } from '../components/UI';
import { ShieldCheck, Lock, Mail, ArrowRight, Loader2, AlertCircle, UserCheck, ShieldAlert, Shield, ChevronRight } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  // @ts-ignore
  const from = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('jane@luxcomply.lu');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await authService.login(email, password);
      const targetPath = res.user.role === 'Admin' ? '/admin' : '/dashboard';
      navigate(targetPath, { replace: true });
    } catch (err: any) {
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (e: string, p: string) => {
      setEmail(e);
      setPassword(p);
      // Automatically trigger login for better demo flow
      setLoading(true);
      try {
        const res = await authService.login(e, p);
        const targetPath = res.user.role === 'Admin' ? '/admin' : '/dashboard';
        navigate(targetPath, { replace: true });
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
  };

  return (
    <div className="min-h-screen bg-brand-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-6">
            <Link to="/" className="bg-brand-800 p-3 rounded-xl shadow-lg hover:scale-105 transition-transform">
                <ShieldCheck className="w-10 h-10 text-brand-500" />
            </Link>
        </div>
        <h2 className="text-center text-3xl font-extrabold text-brand-800 font-heading tracking-tight">
          Secure Portal Access
        </h2>
        <p className="mt-2 text-center text-sm text-brand-600">
          Sign in to your regulatory dashboard
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="py-8 px-4 shadow-2xl border-0 sm:px-10 bg-white">
          <form className="space-y-6" onSubmit={handleLogin}>
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-4 flex items-start">
                    <AlertCircle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-700">{error}</p>
                </div>
            )}
            
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-brand-800 mb-1">
                Corporate Email
              </label>
              <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-brand-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all"
                    placeholder="name@company.lu"
                  />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-brand-800 mb-1">
                Password
              </label>
              <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-brand-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all"
                    placeholder="••••••••"
                  />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-brand-700 cursor-pointer">
                  Remember device
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-semibold text-brand-600 hover:text-brand-500 underline underline-offset-4">
                  Reset password
                </a>
              </div>
            </div>

            <div>
              <Button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-xl text-sm font-bold text-white bg-brand-800 hover:bg-brand-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-all"
                disabled={loading}
              >
                {loading ? (
                    <><Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" /> Validating Session...</>
                ) : (
                    <><span className="mr-2">Sign In</span> <ArrowRight className="h-4 w-4" /></>
                )}
              </Button>
            </div>
          </form>

          {/* Quick Demo Login Section */}
          <div className="mt-10 pt-6 border-t border-slate-100">
             <div className="flex items-center justify-center space-x-2 mb-6">
                <div className="h-px bg-slate-200 flex-1"></div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2 whitespace-nowrap">Instant Demo Access</h3>
                <div className="h-px bg-slate-200 flex-1"></div>
             </div>
             
             <div className="space-y-3">
                <button 
                  disabled={loading}
                  onClick={() => quickLogin('jane@luxcomply.lu', 'password123')}
                  className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50 transition-all group"
                >
                   <div className="flex items-center">
                      <div className="p-2 bg-brand-100 rounded-lg mr-4 text-brand-600 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                        <UserCheck size={20} />
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-bold text-brand-800">Compliance Officer</div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold">Standard Operations</div>
                      </div>
                   </div>
                   <ChevronRight size={16} className="text-slate-300 group-hover:text-brand-500 transform group-hover:translate-x-1 transition-all" />
                </button>

                <button 
                  disabled={loading}
                  onClick={() => quickLogin('admin@luxcomply.lu', 'password123')}
                  className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-brand-800 hover:bg-brand-50 transition-all group"
                >
                   <div className="flex items-center">
                      <div className="p-2 bg-slate-100 rounded-lg mr-4 text-slate-600 group-hover:bg-brand-800 group-hover:text-white transition-colors">
                        <ShieldAlert size={20} />
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-bold text-brand-800">System Admin</div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold">Governance & Audit</div>
                      </div>
                   </div>
                   <ChevronRight size={16} className="text-slate-300 group-hover:text-brand-800 transform group-hover:translate-x-1 transition-all" />
                </button>

                <button 
                  disabled={loading}
                  onClick={() => quickLogin('inspector@cssf.lu', 'password123')}
                  className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-status-warning hover:bg-yellow-50/50 transition-all group"
                >
                   <div className="flex items-center">
                      <div className="p-2 bg-yellow-100 rounded-lg mr-4 text-status-warning group-hover:bg-status-warning group-hover:text-white transition-colors">
                        <Shield size={20} />
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-bold text-brand-800">CSSF Inspector</div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold">Formal Review Mode</div>
                      </div>
                   </div>
                   <ChevronRight size={16} className="text-slate-300 group-hover:text-status-warning transform group-hover:translate-x-1 transition-all" />
                </button>
             </div>
          </div>
        </Card>
        
        <p className="mt-8 text-center text-xs text-slate-400">
           By signing in, you agree to the terms of the Sovereign Data Residency agreement and LBR Art. 544.
        </p>
      </div>
    </div>
  );
};
