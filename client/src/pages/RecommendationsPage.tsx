import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Award,
  ArrowRight,
  TrendingUp,
  RotateCcw,
  BookOpen,
  FolderGit2,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Briefcase,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { RecommendationResponse, CareerMatch } from '../types';

export const RecommendationsPage: React.FC = () => {
  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCareer, setSelectedCareer] = useState<CareerMatch | null>(null);

  const fetchRecommendations = async (refresh = false) => {
    if (refresh) setRefreshing(true);
    else setLoading(true);

    try {
      const res = await api.recommendations.get(refresh);
      setData(res.data);
      if (res.data?.top_career) {
        setSelectedCareer(res.data.top_career);
      }
    } catch (err) {
      console.error('Failed to load recommendations:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-500 font-medium">Running multi-factor career recommendation algorithms...</p>
      </div>
    );
  }

  const topCareer = data?.top_career;

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <Sparkles className="w-6 h-6 text-indigo-600" />
            <span>AI Career & Skill Recommendations</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Intelligent scoring matches your verified skills and academic record to current industry tech roles.
          </p>
        </div>

        <button
          onClick={() => fetchRecommendations(true)}
          disabled={refreshing}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition disabled:opacity-50"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Recalculating...' : 'Refresh Analysis'}</span>
        </button>
      </div>

      {/* AI Narrative Commentary Banner */}
      {data?.ai_narrative && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-50 via-purple-50 to-cyan-50 dark:from-indigo-950/40 dark:via-purple-950/40 dark:to-cyan-950/40 border border-indigo-200/80 dark:border-indigo-900/50 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>Personalized AI Guidance Synthesis</span>
          </div>
          <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
            {data.ai_narrative}
          </p>
        </div>
      )}

      {/* Transparent Scoring Methodology Note */}
      <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-2">
        <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
          <HelpCircle className="w-4 h-4 text-indigo-600" />
          <span>Transparent Scoring Formula & Methodology</span>
        </div>
        <p className="font-mono text-[11px] bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
          Career Match Score = (Sum of Weighted Acquired Skills / Total Required Skills) × 100 + Stated Interest Bonus (up to +7%) + Target Goal Bonus (up to +9%)
        </p>
        <p className="text-[11px]">
          Proficiency Weights: Beginner (60%), Intermediate (85%), Advanced (100%). {data?.transparency_notes.disclaimer}
        </p>
      </div>

      {/* Ranked Career Matches List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Ranked Career Suitability ({data?.career_matches?.length || 0} Evaluated)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(data?.career_matches || []).map((career, idx) => (
            <div
              key={career.career_id}
              className={`p-6 rounded-2xl border transition-all ${
                idx === 0
                  ? 'border-indigo-500 bg-white dark:bg-slate-900 shadow-md ring-2 ring-indigo-500/10'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400">#{idx + 1}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {career.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">
                    {career.title}
                  </h3>
                </div>

                <div className="text-right">
                  <span className={`text-xl font-extrabold ${idx === 0 ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>
                    {career.match_percentage}%
                  </span>
                  <p className="text-[10px] text-slate-400 font-medium">Match Score</p>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                {career.short_desc}
              </p>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 mb-4 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    career.match_percentage >= 75
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600'
                      : career.match_percentage >= 50
                      ? 'bg-cyan-500'
                      : 'bg-slate-400'
                  }`}
                  style={{ width: `${career.match_percentage}%` }}
                />
              </div>

              {/* Skills summary */}
              <div className="space-y-2 text-xs">
                <div>
                  <span className="font-semibold text-slate-600 dark:text-slate-400">Missing Skills: </span>
                  <span className="text-rose-600 dark:text-rose-400 font-medium">
                    {career.missing_skills.slice(0, 3).join(', ') || 'None! Excellent fit.'}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-slate-600 dark:text-slate-400">Industry Compensation: </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{career.median_salary}</span>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <Link
                  to={`/gap-analysis`}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Inspect Gap Analysis
                </Link>
                <Link
                  to="/learning-paths"
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  <span>View 4-Phase Roadmap</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
