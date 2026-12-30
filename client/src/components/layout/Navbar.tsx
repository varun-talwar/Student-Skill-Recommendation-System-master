import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sun, Moon, Menu, X, ArrowRight, UserCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const { isAuthenticated, user, theme, toggleTheme, demoLogin } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleDemo = async () => {
    try {
      await demoLogin();
      navigate('/dashboard');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#FAFAF9]/90 dark:bg-[#0B0F19]/90 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo with Asterisk Icon as seen in design */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 flex items-center justify-center transition-transform group-hover:rotate-45 duration-300">
              <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#FF5A36] dark:fill-[#FF6B4A]" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2a1.5 1.5 0 0 1 1.5 1.5v3.13l2.21-2.22a1.5 1.5 0 0 1 2.12 2.12l-2.21 2.22h3.13a1.5 1.5 0 0 1 0 3h-3.13l2.21 2.21a1.5 1.5 0 0 1-2.12 2.12L13.5 13.87v3.13a1.5 1.5 0 0 1-3 0v-3.13l-2.21 2.21a1.5 1.5 0 0 1-2.12-2.12l2.21-2.21H5.25a1.5 1.5 0 0 1 0-3h3.13L6.17 6.53a1.5 1.5 0 0 1 2.12-2.12l2.21 2.22V3.5A1.5 1.5 0 0 1 12 2z" />
              </svg>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-sans">
                Student Skill Recommendation System
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Simple & Clean) */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              About
            </a>
            <a href="#courses" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Courses
            </a>
            <a href="#features" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Features
            </a>
            <a href="#faq" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              FAQ
            </a>
          </div>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3.5">
            {/* Quick Demo */}
            <button
              onClick={handleDemo}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700/80 transition-all flex items-center gap-1.5"
              title="Launch sample student experience as Rahul"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF5A36]" />
              <span>Demo Student</span>
            </button>

            {/* Dark Mode Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 bg-slate-100/80 hover:bg-slate-200/80 dark:bg-slate-800/80 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700 transition-all"
              aria-label="Toggle dark mode"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400 transition-transform rotate-0 hover:rotate-90" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700 transition-transform -rotate-12 hover:rotate-0" />
              )}
            </button>

            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full text-white bg-gradient-to-r from-[#FF5E3A] via-[#FF3B69] to-[#E02476] shadow-md shadow-rose-500/20 hover:opacity-95 transition-all"
              >
                <UserCircle className="w-4 h-4" />
                <span>Dashboard ({user?.full_name?.split(' ')[0] || 'Student'})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                {/* Contact Us / Get Started button matching the design */}
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold rounded-full text-white bg-gradient-to-r from-[#FF5E3A] via-[#FF3B69] to-[#E02476] shadow-md shadow-rose-500/25 hover:shadow-lg hover:shadow-rose-500/35 hover:scale-[1.02] transition-all"
                >
                  Contact Us
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu and theme toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-[#FAFAF9] dark:bg-[#0B0F19] px-5 pt-3 pb-6 space-y-3">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-700 dark:text-slate-200 font-medium py-1.5"
          >
            About
          </a>
          <a
            href="#courses"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-700 dark:text-slate-200 font-medium py-1.5"
          >
            Courses
          </a>
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-700 dark:text-slate-200 font-medium py-1.5"
          >
            Features
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-700 dark:text-slate-200 font-medium py-1.5"
          >
            FAQ
          </a>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleDemo();
              }}
              className="w-full text-center py-2.5 px-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#FF5A36]" />
              <span>⚡ Try Demo Student (Rahul)</span>
            </button>
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 px-4 rounded-full bg-gradient-to-r from-[#FF5E3A] via-[#FF3B69] to-[#E02476] text-white font-semibold shadow"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 px-4 rounded-full border border-slate-300 dark:border-slate-700 font-medium text-slate-800 dark:text-slate-200"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 px-4 rounded-full bg-gradient-to-r from-[#FF5E3A] via-[#FF3B69] to-[#E02476] text-white font-semibold shadow"
                >
                  Contact Us
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};