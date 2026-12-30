import React from 'react';
import { Menu, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

interface DashboardHeaderProps {
  onMenuClick: () => void;
  stats?: {
    total_skills?: number;
    skills_improved?: number;
    overall_progress?: number;
    recommended_careers?: number;
  };
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onMenuClick, stats }) => {
  const { user, profile, theme, toggleTheme } = useAuth();
  const isDark = theme === 'dark';

  // Profile completion calculation
  let completionCount = 0;
  if (profile?.college_name) completionCount += 20;
  if (profile?.department) completionCount += 20;
  if (profile?.cgpa) completionCount += 20;
  if (profile?.interests && profile.interests.length > 0) completionCount += 20;
  if (profile?.career_goals && profile.career_goals.length > 0) completionCount += 20;
  const profileCompletion = Math.min(100, Math.max(20, completionCount));

  let completionColor = isDark ? 'text-gray-400' : 'text-gray-600';
  let completionBarColor = isDark ? 'bg-gray-400' : 'bg-gray-400';
  if (profileCompletion > 0) {
    if (profileCompletion <= 40) {
      completionColor = isDark ? 'text-red-400' : 'text-red-600';
      completionBarColor = 'bg-red-500';
    } else if (profileCompletion <= 70) {
      completionColor = isDark ? 'text-yellow-400' : 'text-yellow-600';
      completionBarColor = 'bg-yellow-400';
    } else {
      completionColor = isDark ? 'text-green-400' : 'text-green-600';
      completionBarColor = 'bg-green-500';
    }
  }

  return (
    <header className={`sticky top-0 z-30 ${isDark ? 'bg-[#2d2d2d]' : 'bg-white'} backdrop-blur-md border-b ${isDark ? 'border-[#404040]' : 'border-gray-200'} transition-colors duration-300`}>
      <div className="px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Left: Mobile hamburger & welcome */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className={`p-2 rounded-lg ${isDark ? 'text-gray-400 hover:text-white hover:bg-[#404040]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'} lg:hidden`}
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className={`text-lg sm:text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center gap-2`}>
              <span>Welcome back, {user?.full_name?.split(' ')[0] || 'Student'}!</span>
              <span className="hidden sm:inline-block text-lg">👋</span>
            </h1>
            <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
              {profile?.college_name ? `${profile.college_name} • ${profile.semester || 'Current Semester'}` : 'Your AI Career Guidance Dashboard'}
            </p>
          </div>
        </div>

        {/* Right: Quick Pills & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Profile completion badge */}
          <Link
            to="/profile"
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full ${isDark ? 'bg-[#404040] hover:bg-[#4a4a4a]' : 'bg-gray-100 hover:bg-gray-200'} transition-colors text-xs font-medium`}
          >
            <span className={`text-gray-400 dark:text-gray-400`}>Profile:</span>
            <span className={`font-semibold ${completionColor}`}>{profileCompletion}% Complete</span>
            <div className={`w-12 h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-[#404040]' : 'bg-gray-200'}`}>
              <div
                className={`h-full ${completionBarColor} rounded-full`}
                style={{ width: `${profileCompletion}%` }}
              />
            </div>
          </Link>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg ${isDark ? 'text-gray-400 hover:text-white hover:bg-[#404040]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'} transition-colors`}
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* User Profile Avatar Link */}
          <Link
            to="/profile"
            className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-semibold text-xs flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
          >
            {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
          </Link>
        </div>
      </div>
    </header>
  );
};
