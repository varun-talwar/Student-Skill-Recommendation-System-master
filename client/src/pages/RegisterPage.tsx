import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const RegisterPage: React.FC = () => {
  const { register, theme } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm_password: ''
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isDark = theme === 'dark';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.full_name || !formData.email || !formData.password || !formData.confirm_password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (formData.password !== formData.confirm_password) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      await register(formData);
      navigate('/login');
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please verify your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen w-full relative overflow-hidden px-4 ${isDark ? 'bg-[#1a1a1a] text-white' : 'bg-white text-gray-900'}`}>
      <div className="relative z-10 flex min-h-screen items-center justify-center py-12 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className={`rounded-2xl shadow-lg p-8 lg:p-10 relative ${isDark ? 'bg-[#2d2d2d] border border-[#404040]' : 'bg-white border border-[#e5e5e5] shadow-xl'}`}>
            <div className="text-center mb-8">
              <div className="flex flex-col items-center mb-4">
                <div className="relative w-24 h-24 mx-auto">
                  <svg
                    className="w-full h-full"
                    viewBox="0 0 200 200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="100" cy="100" r="85" stroke="#FBBF24" strokeWidth="10" />
                    <path d="M30 115 L100 150 L170 115 L100 115 Z" fill="#3B82F6" opacity="0.9" />
                    <path d="M100 150 L170 115 L100 115 L100 150 Z" fill="#F59E0B" opacity="0.95" />
                    <path d="M30 115 L100 115 L100 150 L30 115 Z" fill="#1E40AF" opacity="0.9" />
                    <circle cx="100" cy="85" r="20" fill="#3B82F6" />
                    <ellipse cx="100" cy="105" rx="22" ry="12" fill="#60A5FA" />
                    <path d="M85 60 L115 60 L100 70 L85 60 Z" fill="#FBBF24" />
                    <rect x="95" y="52" width="10" height="8" fill="#FBBF24" />
                    <path d="M55 90 L68 75 L81 90" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="50" y="105" width="10" height="25" rx="2" fill="#3B82F6" />
                    <rect x="64" y="90" width="10" height="40" rx="2" fill="#60A5FA" />
                    <rect x="78" y="80" width="10" height="50" rx="2" fill="#FBBF24" />
                    <circle cx="150" cy="85" r="20" fill="#3B82F6" />
                    <circle cx="150" cy="85" r="8" fill="none" stroke="#3B82F6" strokeWidth="3" />
                    <path d="M150 65 L150 55 M150 115 L150 105 M132 85 L122 85 M168 85 L158 85" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="150" cy="82" r="10" fill="#FBBF24" />
                    <rect x="145" y="90" width="10" height="6" fill="#3B82F6" />
                    <path d="M147 88 L150 85 L153 88" fill="#3B82F6" />
                  </svg>
                </div>
              </div>
              <p className={`text-sm font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Student Skill
              </p>
              <p className={`text-xs font-bold tracking-wider uppercase ${isDark ? 'text-yellow-400' : 'text-gray-500'}`}>
                Recommendation System
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-start gap-2 mb-6">
                <AlertCircle className="w-4 h-4 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-1.5`}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  required
                  placeholder="e.g. Santosh"
                  className={`w-full pl-4 pr-4 py-3 text-sm rounded-lg ${isDark ? 'bg-[#2d2d2d] border-[#404040] focus:ring-2 focus:ring-yellow-400 text-white placeholder-gray-500' : 'bg-white border-[#d0d0d0] focus:ring-2 focus:ring-[#FBBF24] text-gray-900 placeholder-gray-500'} focus:outline-none transition-all`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-1.5`}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="you@company.com"
                  className={`w-full pl-4 pr-4 py-3 text-sm rounded-lg ${isDark ? 'bg-[#2d2d2d] border-[#404040] focus:ring-2 focus:ring-yellow-400 text-white placeholder-gray-500' : 'bg-white border-[#d0d0d0] focus:ring-2 focus:ring-[#FBBF24] text-gray-900 placeholder-gray-500'} focus:outline-none transition-all`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-1.5`}>
                  Password
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  placeholder="••••••••"
                  className={`w-full pl-4 pr-4 py-3 text-sm rounded-lg ${isDark ? 'bg-[#2d2d2d] border-[#404040] focus:ring-2 focus:ring-yellow-400 text-white placeholder-gray-500' : 'bg-white border-[#d0d0d0] focus:ring-2 focus:ring-[#FBBF24] text-gray-900 placeholder-gray-500'} focus:outline-none transition-all`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-1.5`}>
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={formData.confirm_password}
                  onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
                  required
                  placeholder="••••••••"
                  className={`w-full pl-4 pr-4 py-3 text-sm rounded-lg ${isDark ? 'bg-[#2d2d2d] border-[#404040] focus:ring-2 focus:ring-yellow-400 text-white placeholder-gray-500' : 'bg-white border-[#d0d0d0] focus:ring-2 focus:ring-[#FBBF24] text-gray-900 placeholder-gray-500'} focus:outline-none transition-all`}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3.5 px-4 rounded-lg font-bold ${isDark ? 'text-[#1a1a1a] bg-yellow-400 hover:bg-yellow-300 shadow-lg shadow-yellow-400/30' : 'text-[#1a1a1a] bg-[#FBBF24] hover:bg-[#F59E0B] shadow-lg shadow-[#FBBF24]/30'} active:scale-[0.99] transition disabled:opacity-60 flex items-center justify-center gap-2`}
              >
                {loading ? (
                  <span>Creating Account...</span>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className={`w-full border-t ${isDark ? 'border-[#404040]' : 'border-gray-200'}`}></span>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className={`px-2 ${isDark ? 'bg-[#2d2d2d] text-gray-400' : 'bg-white text-gray-500'}`}>
                  Or
                </span>
              </div>
            </div>

            <p className="text-center text-sm mb-4">
              Already have an account?{' '}
              <Link to="/login" className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'} hover:underline`}>
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
