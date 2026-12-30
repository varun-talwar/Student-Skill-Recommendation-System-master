import React from 'react';
import { Heart, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F5F5F4] dark:bg-[#080B12] text-slate-600 dark:text-slate-400 border-t border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-7 h-7 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#FF5A36] dark:fill-[#FF6B4A]" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2a1.5 1.5 0 0 1 1.5 1.5v3.13l2.21-2.22a1.5 1.5 0 0 1 2.12 2.12l-2.21 2.22h3.13a1.5 1.5 0 0 1 0 3h-3.13l2.21 2.21a1.5 1.5 0 0 1-2.12 2.12L13.5 13.87v3.13a1.5 1.5 0 0 1-3 0v-3.13l-2.21 2.21a1.5 1.5 0 0 1-2.12-2.12l2.21-2.21H5.25a1.5 1.5 0 0 1 0-3h3.13L6.17 6.53a1.5 1.5 0 0 1 2.12-2.12l2.21 2.22V3.5A1.5 1.5 0 0 1 12 2z" />
                </svg>
              </div>
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-sans">
                Student Skill Recommendation System
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-sm">
              Empowering college students with job-ready data science, AI, and software engineering skills through hands-on practice, personalized roadmaps, and industry mentorship.
            </p>
            <div className="flex items-center gap-3 pt-2 text-slate-500 dark:text-slate-400">
              {/* GitHub */}
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-slate-200/80 dark:bg-slate-800/80 flex items-center justify-center hover:text-slate-900 dark:hover:text-white transition-colors" aria-label="GitHub">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-slate-200/80 dark:bg-slate-800/80 flex items-center justify-center hover:text-slate-900 dark:hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Platform
            </h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">About Us</a></li>
              <li><a href="#courses" className="hover:text-slate-900 dark:hover:text-white transition-colors">Practical Courses</a></li>
              <li><Link to="/assessment" className="hover:text-slate-900 dark:hover:text-white transition-colors">Skill Assessment</Link></li>
              <li><Link to="/gap-analysis" className="hover:text-slate-900 dark:hover:text-white transition-colors">Skill Gap Matrix</Link></li>
              <li><Link to="/careers" className="hover:text-slate-900 dark:hover:text-white transition-colors">Career Pathways</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Resources
            </h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#faq" className="hover:text-slate-900 dark:hover:text-white transition-colors">Frequently Asked Questions</a></li>
              <li><Link to="/learning-paths" className="hover:text-slate-900 dark:hover:text-white transition-colors">Curated Roadmaps</Link></li>
              <li><Link to="/projects" className="hover:text-slate-900 dark:hover:text-white transition-colors">Hands-on Projects</Link></li>
              <li><Link to="/login" className="hover:text-slate-900 dark:hover:text-white transition-colors">Student Sign In</Link></li>
              <li><Link to="/register" className="hover:text-slate-900 dark:hover:text-white transition-colors">Join as Student</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Mail className="w-4 h-4 text-[#FF5A36]" />
                <span>support@skillab.ai</span>
              </li>
              <li className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-[#FF5A36]" />
                <span>Tech Learning Hub</span>
              </li>
              <li className="pt-2">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5A36] hover:text-[#E02476] transition-colors"
                >
                  <span>Start learning today</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Skillab. All rights reserved. Simple, clean, job-ready education.</p>
          <div className="flex items-center gap-1 text-slate-500">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 mx-0.5" />
            <span>for future AI & data pioneers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};