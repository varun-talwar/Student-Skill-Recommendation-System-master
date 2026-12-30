import React, { useState, useEffect } from 'react';
import {
  SplitSquareVertical,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Filter,
  Layers
} from 'lucide-react';
import { api } from '../services/api';
import { Link } from 'react-router-dom';

interface GapMatrixItem {
  required_skill: string;
  current_level: string;
  target_level: string;
  gap_severity: 'High' | 'Medium' | 'Low';
}

export const GapAnalysisPage: React.FC = () => {
  const [targetRole, setTargetRole] = useState('Data Scientist');
  const [availableRoles, setAvailableRoles] = useState<string[]>([]);
  const [matrix, setMatrix] = useState<GapMatrixItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchGapData = async (roleName: string) => {
    setLoading(true);
    try {
      const res = await api.recommendations.getGapAnalysis(roleName);
      setTargetRole(res.target_role);
      setAvailableRoles(res.available_roles || []);
      setMatrix(res.gap_matrix || []);
    } catch (err) {
      console.error('Failed to load gap analysis:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGapData(targetRole);
  }, []);

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newRole = e.target.value;
    setTargetRole(newRole);
    fetchGapData(newRole);
  };

  // Group metrics
  const masteredSkills = matrix.filter((m) => m.current_level === 'Advanced');
  const needImprovementSkills = matrix.filter((m) => m.current_level === 'Beginner' || m.current_level === 'Intermediate');
  const missingSkills = matrix.filter((m) => m.current_level === 'Not Learned');

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Advanced':
        return 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800';
      case 'Intermediate':
        return 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800';
      case 'Beginner':
        return 'bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-300 dark:border-cyan-800';
      default:
        return 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900';
    }
  };

  const getProgressWidth = (level: string) => {
    switch (level) {
      case 'Advanced':
        return '100%';
      case 'Intermediate':
        return '65%';
      case 'Beginner':
        return '35%';
      default:
        return '5%';
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header & Target Role Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <SplitSquareVertical className="w-6 h-6 text-indigo-600" />
            <span>Skill Gap Analysis Matrix</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Compare your verified competencies against industry-standard requirements for your target career role.
          </p>
        </div>

        {/* Role Switcher */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Target Career:
          </label>
          <select
            value={targetRole}
            onChange={handleRoleChange}
            className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            {availableRoles.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 3 Summary Highlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {/* Card 1: Strong Skills */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Strong Skills</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{masteredSkills.length}</p>
            <p className="text-[11px] text-emerald-600 font-medium">Ready for production</p>
          </div>
        </div>

        {/* Card 2: Needs Improvement */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Needs Improvement</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{needImprovementSkills.length}</p>
            <p className="text-[11px] text-amber-600 font-medium">Has baseline knowledge</p>
          </div>
        </div>

        {/* Card 3: Missing Skills */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center flex-shrink-0">
            <XCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Not Yet Learned</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{missingSkills.length}</p>
            <p className="text-[11px] text-rose-500 font-medium">High priority for study</p>
          </div>
        </div>
      </div>

      {/* Main Interactive Comparison Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Skill Comparison for {targetRole}
            </h2>
            <p className="text-xs text-slate-500">
              Evaluated against industry benchmarks for collegiate hires and entry-level positions.
            </p>
          </div>
          <Link
            to="/learning-paths"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            <span>View Recommended Learning Path</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-400 text-sm">Analyzing skills...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-3.5 px-6">Required Skill</th>
                  <th className="py-3.5 px-6">Current Level</th>
                  <th className="py-3.5 px-6">Target Level</th>
                  <th className="py-3.5 px-6">Proficiency Gauge</th>
                  <th className="py-3.5 px-6">Recommended Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                {matrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                    {/* Skill Name */}
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">
                      {row.required_skill}
                    </td>

                    {/* Current Level */}
                    <td className="py-4 px-6">
                      <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-semibold border ${getLevelColor(row.current_level)}`}>
                        {row.current_level}
                      </span>
                    </td>

                    {/* Target Level */}
                    <td className="py-4 px-6">
                      <span className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                        {row.target_level}
                      </span>
                    </td>

                    {/* Visual Progress Bar */}
                    <td className="py-4 px-6 w-48">
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            row.current_level === 'Advanced'
                              ? 'bg-emerald-500'
                              : row.current_level === 'Intermediate'
                              ? 'bg-indigo-500'
                              : row.current_level === 'Beginner'
                              ? 'bg-cyan-500'
                              : 'bg-rose-400'
                          }`}
                          style={{ width: getProgressWidth(row.current_level) }}
                        />
                      </div>
                    </td>

                    {/* Recommended Action */}
                    <td className="py-4 px-6 text-xs">
                      {row.current_level === 'Not Learned' ? (
                        <Link
                          to={`/courses?skill=${encodeURIComponent(row.required_skill)}`}
                          className="font-semibold text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1"
                        >
                          Enroll in Course →
                        </Link>
                      ) : row.current_level === 'Beginner' ? (
                        <Link
                          to={`/projects?skill=${encodeURIComponent(row.required_skill)}`}
                          className="font-semibold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                        >
                          Build Practice Project →
                        </Link>
                      ) : (
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                          ✓ Ready for interviews
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
