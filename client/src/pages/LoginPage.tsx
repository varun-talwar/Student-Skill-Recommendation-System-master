import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login, theme } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isDark = theme === 'dark';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please provide both your registered email and password.');
      return;
    }

    setLoading(true);
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen w-full relative overflow-hidden px-4 ${isDark ? 'bg-[#1a1a1a] text-white' : 'bg-white text-gray-900'}`}>
      <div className="relative z-10 flex min-h-screen items-center justify-center py-8 px-4">
        <div className="max-w-sm w-full space-y-6">
          <div className={`rounded-2xl shadow-lg p-6 relative ${isDark ? 'bg-[#2d2d2d] border border-[#404040]' : 'bg-white border border-[#e5e5e5] shadow-xl'}`}>
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg className="w-6 h-6 text-orange-600" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="45" stroke="#1E3A8A" strokeWidth="4" />
                  <circle cx="50" cy="35" r="15" fill="#1E3A8A" />
                  <path d="M35 60 L65 60 L50 70 L35 60 Z" fill="#FBBF24" />
                  <rect x="47" y="52" width="6" height="5" fill="#FBBF24" />
                  <path d="M32 52 L40 45 L48 52" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="70" cy="50" r="13" fill="#1E3A8A" />
                  <circle cx="70" cy="47" r="6" fill="#FBBF24" />
                </svg>
                <span className="text-sm font-bold text-orange-600 tracking-tight">Student Skill</span>
              </div>
              <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
                Welcome back
              </h2>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Sign in to your account
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-start gap-2 mb-6">
                <AlertCircle className="w-4 h-4 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-1.5`}>
                  Email Address
                </label>
                <div className="relative">
                  <Mail className={`w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-600'} absolute left-3 top-1/2 -translate-y-1/2`} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="santosh@gmail.com"
                    className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-lg ${isDark ? 'bg-[#2d2d2d] border-[#404040] focus:ring-2 focus:ring-orange-500 text-white placeholder-gray-500' : 'bg-white border-[#d0d0d0] focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500'} focus:outline-none transition-all`}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className={`text-xs font-medium ${isDark ? 'text-orange-400' : 'text-orange-600'} hover:underline transition`}
                  >
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className={`w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-600'} absolute left-3 top-1/2 -translate-y-1/2`} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className={`w-full pl-9 pr-10 py-2.5 text-sm rounded-lg ${isDark ? 'bg-[#2d2d2d] border-[#404040] focus:ring-2 focus:ring-orange-500 text-white placeholder-gray-500' : 'bg-white border-[#d0d0d0] focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-500'} focus:outline-none transition-all`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-500 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className={`w-4 h-4 rounded ${isDark ? 'text-orange-500 focus:ring-orange-500 border-[#404040] bg-[#2d2d2d]' : 'text-orange-500 focus:ring-orange-500 border-gray-300 bg-white'}`}
                />
                <label htmlFor="remember-me" className={`ml-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Remember me on this browser
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 px-4 rounded-lg font-bold ${isDark ? 'text-[#1a1a1a] bg-orange-500 hover:bg-orange-400 shadow-lg shadow-orange-500/30' : 'text-[#1a1a1a] bg-[#f97316] hover:bg-[#ea580c] shadow-lg shadow-[#f97316]/30'} active:scale-[0.99] transition disabled:opacity-60 flex items-center justify-center gap-2`}
              >
                {loading ? (
                  <span>Signing in...</span>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t ${isDark ? 'border-[#404040]' : 'border-gray-200'}">
              <p className={`text-center text-sm mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Don't have an account?{' '}
                <Link to="/register" className={`font-bold ${isDark ? 'text-orange-400' : 'text-orange-600'} hover:underline`}>
                  Create account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
