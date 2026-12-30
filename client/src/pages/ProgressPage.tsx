import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  Clock,
  BookOpen,
  FolderGit2,
  Award,
  Plus,
  CheckCircle2,
  Calendar,
  Sparkles
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';
import { api } from '../services/api';
import { ProgressSummary } from '../types';

export const ProgressPage: React.FC = () => {
  const [data, setData] = useState<ProgressSummary | null>(null);
  const [loading, setLoading] = useState(true);

  // Log study hours modal state
  const [showModal, setShowModal] = useState(false);
  const [logHours, setLogHours] = useState('');
  const [activityType, setActivityType] = useState('Course Study');
  const [logNotes, setLogNotes] = useState('');
  const [logLoading, setLogLoading] = useState(false);
  const [logSuccess, setLogSuccess] = useState<string | null>(null);

  const fetchProgress = async () => {
    setLoading(true);
    try {
      const res = await api.progress.getSummary();
      setData(res);
    } catch (err) {
      console.error('Failed to load progress summary:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  const handleLogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!logHours || isNaN(parseFloat(logHours))) return;

    setLogLoading(true);
    try {
      await api.progress.logHours(parseFloat(logHours), activityType, logNotes);
      setLogSuccess(`Successfully logged ${logHours} hours of ${activityType}!`);
      setLogHours('');
      setLogNotes('');
      setTimeout(() => {
        setLogSuccess(null);
        setShowModal(false);
      }, 1500);
      fetchProgress();
    } catch (err) {
      console.error(err);
    } finally {
      setLogLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-500 font-medium">Loading your student learning trajectory...</p>
      </div>
    );
  }

  const summary = data?.summary || {
    total_skills: 0,
    skills_improved: 0,
    completed_courses: 0,
    in_progress_courses: 0,
    completed_projects: 0,
    in_progress_projects: 0,
    learning_hours: 0,
    overall_progress: 0,
    latest_assessment_score: null
  };

  const weeklyActivity = data?.weekly_activity || [];

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <TrendingUp className="w-6 h-6 text-indigo-600" />
            <span>Progress Tracking & Analytics</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Track courses completed, projects shipped, hours logged, and weekly consistency metrics.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/20 transition active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Log Study Hours</span>
        </button>
      </div>

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Completed Courses</p>
            <p className="text-3xl font-black text-slate-900 dark:text-white">{summary.completed_courses}</p>
            <p className="text-[11px] text-slate-400">{summary.in_progress_courses} in active study</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Completed Projects</p>
            <p className="text-3xl font-black text-slate-900 dark:text-white">{summary.completed_projects}</p>
            <p className="text-[11px] text-slate-400">{summary.in_progress_projects} currently coding</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <FolderGit2 className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Skills Elevated</p>
            <p className="text-3xl font-black text-slate-900 dark:text-white">{summary.skills_improved}</p>
            <p className="text-[11px] text-emerald-600 font-medium">Intermediate or Advanced</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Learning Hours</p>
            <p className="text-3xl font-black text-slate-900 dark:text-white">{summary.learning_hours}</p>
            <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium">{summary.overall_progress}% roadmap target</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Weekly Activity Chart */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Weekly Learning Activity</h2>
            <p className="text-xs text-slate-500">Recorded study hours and hands-on coding dedication (Mon-Sun)</p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
            Active Streak
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyActivity} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis unit=" hrs" tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(val: any) => [`${val} Hours`, 'Study Duration']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: 8, color: '#fff' }}
              />
              <Bar dataKey="hours" fill="#6366F1" radius={[6, 6, 0, 0]}>
                {weeklyActivity.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.hours >= 5 ? '#10B981' : entry.hours >= 3.5 ? '#6366F1' : '#38BDF8'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity Log */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Recent Learning Milestones
        </h2>

        {(data?.recent_activities || []).length === 0 ? (
          <p className="text-xs text-slate-400 py-3">No activity logged yet. Save a course or project to start tracking.</p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {data?.recent_activities.map((item, idx) => (
              <div key={idx} className="py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                    item.status === 'completed'
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700'
                      : 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700'
                  }`}>
                    {item.status === 'completed' ? '✓' : '•'}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{item.item_title}</h4>
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider font-medium">{item.item_type}</p>
                  </div>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                  item.status === 'completed'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                    : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                }`}>
                  {item.status === 'completed' ? 'Completed 100%' : `${item.progress_percentage}% In Progress`}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Log Hours Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Log Study Session</h3>
            <p className="text-xs text-slate-500">Record dedicated learning hours to keep your trajectory active.</p>

            {logSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                {logSuccess}
              </div>
            )}

            <form onSubmit={handleLogSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Hours Studied
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  max="16"
                  value={logHours}
                  onChange={(e) => setLogHours(e.target.value)}
                  required
                  placeholder="e.g. 2.5"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Activity Type
                </label>
                <select
                  value={activityType}
                  onChange={(e) => setActivityType(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value="Course Study">Course Video / Reading</option>
                  <option value="Project Coding">Hands-on Project Coding</option>
                  <option value="LeetCode / DSA">Algorithm & DSA Practice</option>
                  <option value="Academic Revision">Academic Subject Preparation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Notes (optional)
                </label>
                <input
                  type="text"
                  value={logNotes}
                  onChange={(e) => setLogNotes(e.target.value)}
                  placeholder="e.g. Completed Pandas EDA module"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={logLoading}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  {logLoading ? 'Saving...' : 'Save Study Log'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
