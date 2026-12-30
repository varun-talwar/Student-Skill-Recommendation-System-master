import React, { useState, useEffect } from 'react';
import {
  Route,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
  BookOpen,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { api } from '../services/api';
import { RoadmapPhase, RecommendationResponse } from '../types';
import { Link } from 'react-router-dom';

export const LearningPathsPage: React.FC = () => {
  const [recommendation, setRecommendation] = useState<RecommendationResponse | null>(null);
  const [completedPhases, setCompletedPhases] = useState<number[]>(() => {
    const saved = localStorage.getItem('skillpath_completed_phases');
    return saved ? JSON.parse(saved) : [1];
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoadmap = async () => {
      setLoading(true);
      try {
        const res = await api.recommendations.get(false);
        setRecommendation(res.data);
      } catch (err) {
        console.error('Failed to load roadmap:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoadmap();
  }, []);

  const togglePhaseCompletion = (phaseNumber: number) => {
    let updated: number[];
    if (completedPhases.includes(phaseNumber)) {
      updated = completedPhases.filter((p) => p !== phaseNumber);
    } else {
      updated = [...completedPhases, phaseNumber];
    }
    setCompletedPhases(updated);
    localStorage.setItem('skillpath_completed_phases', JSON.stringify(updated));
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-500 font-medium">Assembling customized learning roadmap phases...</p>
      </div>
    );
  }

  const topCareer = recommendation?.top_career;
  const phases = recommendation?.personalized_roadmap || topCareer?.roadmap_phases || [];
  const completionPercentage = phases.length > 0 ? Math.round((completedPhases.length / phases.length) * 100) : 0;

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <Route className="w-6 h-6 text-indigo-600" />
            <span>Personalized Learning Roadmap</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Tailored 4-phase sequence engineered specifically for your target career as a{' '}
            <span className="font-bold text-indigo-600 dark:text-indigo-400">
              {topCareer?.title || 'Data Scientist'}
            </span>.
          </p>
        </div>

        {/* Overall Completion Progress */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Roadmap Progress</p>
            <p className="text-base font-extrabold text-indigo-600 dark:text-indigo-400">{completionPercentage}% Completed</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 font-bold text-xs">
            {completedPhases.length}/{phases.length}
          </div>
        </div>
      </div>

      {/* Roadmap Timeline */}
      <div className="space-y-6 relative before:absolute before:inset-0 before:left-5 sm:before:left-8 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800 before:pointer-events-none">
        {phases.map((stage, idx) => {
          const isDone = completedPhases.includes(stage.phase);
          return (
            <div
              key={stage.phase}
              className="relative flex items-start gap-4 sm:gap-6 group"
            >
              {/* Phase Milestone Node */}
              <button
                onClick={() => togglePhaseCompletion(stage.phase)}
                className={`relative z-10 w-10 h-10 sm:w-16 sm:h-16 rounded-2xl flex flex-col items-center justify-center font-bold text-xs sm:text-sm shadow-md transition-all group-hover:scale-105 flex-shrink-0 ${
                  isDone
                    ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                    : 'bg-white dark:bg-slate-800 border-2 border-indigo-500 text-indigo-600 dark:text-indigo-400'
                }`}
                title={isDone ? 'Mark as Incomplete' : 'Mark as Completed'}
              >
                {isDone ? (
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
                ) : (
                  <>
                    <span className="text-[9px] sm:text-[10px] text-slate-400 uppercase font-semibold">Phase</span>
                    <span className="text-sm sm:text-lg font-black">{stage.phase}</span>
                  </>
                )}
              </button>

              {/* Phase Details Card */}
              <div className={`flex-1 p-6 rounded-2xl border transition-all ${
                isDone
                  ? 'bg-emerald-50/30 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                      Phase {stage.phase}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {stage.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Est. Duration: {stage.duration}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {stage.description}
                </p>

                {/* Skills tags */}
                <div className="space-y-1.5 mb-4">
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Required Competencies</p>
                  <div className="flex flex-wrap gap-1.5">
                    {stage.skills.map((s, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action footer */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => togglePhaseCompletion(stage.phase)}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                      isDone
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isDone ? 'Phase Completed ✓' : 'Mark Phase as Completed'}</span>
                  </button>

                  <Link
                    to={`/courses?skill=${encodeURIComponent(stage.skills[0] || '')}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <span>Matched Courses</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
