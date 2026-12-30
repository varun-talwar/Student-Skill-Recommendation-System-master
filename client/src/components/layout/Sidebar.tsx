import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  ClipboardCheck,
  SplitSquareVertical,
  BookOpen,
  Briefcase,
  TrendingUp,
  Settings,
  HelpCircle,
  LogOut,
  GraduationCap,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, profile, logout, theme } = useAuth();
  const navigate = useNavigate();
  const isDark = theme === 'dark';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'My Profile', path: '/profile', icon: User },
    { label: 'Skill Assessment', path: '/assessment', icon: ClipboardCheck },
    { label: 'Skill Gap Analysis', path: '/gap-analysis', icon: SplitSquareVertical },
    { label: 'Courses', path: '/courses', icon: BookOpen },
    { label: 'Career Opportunities', path: '/careers', icon: Briefcase },
    { label: 'Progress Tracking', path: '/progress', icon: TrendingUp },
    { label: 'How to Use', path: '/how-to-use', icon: HelpCircle, badge: 'Guide' },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <>
      {isOpen && (
        <div
          className={`fixed inset-0 z-40 ${isDark ? 'bg-[#1a1a1a]/80' : 'bg-gray-900/60'} backdrop-blur-sm lg:hidden`}
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 ${isDark ? 'bg-[#2d2d2d]' : 'bg-white'} border-r ${isDark ? 'border-[#404040]' : 'border-gray-200'} flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b ${isDark ? 'border-[#404040]' : 'border-gray-200'}">
          <NavLink to="/dashboard" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-base bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent block leading-tight">
                Student Skill
              </span>
              <span className={`block text-[9px] font-semibold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Recommendation System
              </span>
            </div>
          </NavLink>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} lg:hidden`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className={`p-4 mx-3 my-3 rounded-xl ${isDark ? 'bg-[#404040] border border-[#4a4a4a]' : 'bg-indigo-50/80 border border-indigo-100/80'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-semibold flex items-center justify-center text-sm shadow-sm">
              {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'S'}
            </div>
            <div className="overflow-hidden">
              <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'} truncate`}>
                {user?.full_name || 'Student'}
              </p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-indigo-600'} truncate`}>
                {profile?.department || 'Computer Science'}
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? isDark
                      ? 'bg-[#404040] text-white shadow-lg shadow-black/20'
                      : 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : isDark
                      ? 'text-gray-400 hover:text-white hover:bg-[#404040]'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3">
                    <item.icon className={`w-4 h-4 ${isActive ? 'text-white' : isDark ? 'text-gray-500' : 'text-gray-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : isDark
                            ? 'bg-[#404040] text-yellow-400 border border-[#404040]'
                            : 'bg-indigo-100 text-indigo-600'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className={`p-3 border-t ${isDark ? 'border-[#404040]' : 'border-gray-200'}`}>
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${isDark ? 'text-gray-400 hover:text-white hover:bg-[#404040]' : 'text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30'} transition-colors`}
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};
