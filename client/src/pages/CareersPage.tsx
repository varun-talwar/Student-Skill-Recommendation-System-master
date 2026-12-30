import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  DollarSign,
  ChevronRight,
  Filter
} from 'lucide-react';
import { api } from '../services/api';
import { CareerMatch, RecommendationResponse } from '../types';
import { Link } from 'react-router-dom';

export const CareersPage: React.FC = () => {
  const [recommendation, setRecommendation] = useState<RecommendationResponse | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCareers = async () => {
      setLoading(true);
      try {
        const res = await api.recommendations.get(false);
        setRecommendation(res.data);
      } catch (err) {
        console.error('Failed to load careers:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCareers();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-500 font-medium">Evaluating career alignments and salary metrics...</p>
      </div>
    );
  }

  const allCareers = recommendation?.career_matches || [];
  const categories = ['All', 'Data Science', 'Artificial Intelligence', 'Web Development', 'Cybersecurity', 'Cloud Computing', 'Mobile App Development', 'UI/UX Design'];

  const filteredCareers = selectedCategory === 'All'
    ? allCareers
    : allCareers.filter((c) => c.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <Briefcase className="w-6 h-6 text-indigo-600" />
            <span>Career & Job Role Recommendations</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Compare target industry roles, salary benchmarks, and personal skill compatibility scores.
          </p>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Careers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCareers.map((career) => (
          <div
            key={career.career_id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-md transition-all group"
          >
            <div className="space-y-4">
              {/* Header row */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {career.category}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {career.title}
                  </h3>
                </div>

                <div className="text-right">
                  <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
                    {career.match_percentage}%
                  </span>
                  <p className="text-[10px] text-slate-400 font-medium">Match Fit</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {career.description}
              </p>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"
                  style={{ width: `${career.match_percentage}%` }}
                />
              </div>

              {/* Salary */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-500">Median Compensation:</span>
                <span className="font-bold text-slate-900 dark:text-white">{career.median_salary}</span>
              </div>

              {/* Required Technical Skills */}
              <div className="space-y-1.5">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Required Skills</p>
                <div className="flex flex-wrap gap-1">
                  {career.matched_skills.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      ✓ {s.skill_name}
                    </span>
                  ))}
                  {career.missing_skills.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/60 text-[11px] font-semibold text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900">
                      ✗ {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Skills Warning */}
              {career.missing_skills.length > 0 && (
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-rose-600 dark:text-rose-400">Skill Gaps to Close: </span>
                  <span>{career.missing_skills.join(', ')}</span>
                </div>
              )}
            </div>

            {/* CTA Button */}
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <Link
                to={`/gap-analysis?role=${encodeURIComponent(career.title)}`}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Inspect Skill Matrix
              </Link>
              <Link
                to="/learning-paths"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/20 transition"
              >
                <span>View Career Roadmap</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
