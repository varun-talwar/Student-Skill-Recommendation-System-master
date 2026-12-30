import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Search,
  Filter,
  ExternalLink,
  Bookmark,
  CheckCircle2,
  Clock,
  Star,
  Award,
  Sparkles
} from 'lucide-react';
import { api } from '../services/api';
import { Course } from '../types';

export const CoursesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const skillParam = searchParams.get('skill') || '';

  const [courses, setCourses] = useState<Course[]>([]);
  const [platformFilter, setPlatformFilter] = useState('YouTube');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState(skillParam);
  const [activeSkillFilter, setActiveSkillFilter] = useState(skillParam);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await api.courses.getAll({
        platform: platformFilter === 'All' ? undefined : platformFilter,
        difficulty: difficultyFilter === 'All' ? undefined : difficultyFilter,
        skill: activeSkillFilter || undefined,
        search: searchQuery || undefined
      });
      setCourses(res.courses || []);
    } catch (err) {
      console.error('Failed to load courses:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = searchParams.get('skill') || '';
    setActiveSkillFilter(s);
    if (s && !searchQuery) {
      setSearchQuery(s);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchCourses();
  }, [platformFilter, difficultyFilter, activeSkillFilter]);

  const handleResetFilters = () => {
    setPlatformFilter('All');
    setDifficultyFilter('All');
    setSearchQuery('');
    setActiveSkillFilter('');
    setSearchParams({});
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCourses();
  };

  const handleToggleComplete = async (courseName: string) => {
    setActionLoading(courseName);
    try {
      await api.courses.toggleComplete(courseName);
      // Update local state smoothly
      setCourses(
        courses.map((c) => {
          if (c.course_name === courseName) {
            const isCompleted = c.status === 'completed';
            return {
              ...c,
              status: isCompleted ? 'in_progress' : 'completed',
              is_saved: true,
              progress_percentage: isCompleted ? 50 : 100
            };
          }
          return c;
        })
      );
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(null);
    }
  };

  const handleSaveCourse = async (courseName: string) => {
    setActionLoading(courseName);
    try {
      await api.courses.save(courseName, 'in_progress', 25);
      setCourses(
        courses.map((c) => (c.course_name === courseName ? { ...c, is_saved: true, status: 'in_progress' } : c))
      );
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(null);
    }
  };

  const platforms = ['All', 'Coursera', 'edX', 'Udemy', 'freeCodeCamp', 'YouTube', 'NPTEL'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            <span>Recommended Learning Courses</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Hand-curated courses from top accredited platforms to bridge your skill gaps.
          </p>
        </div>
      </div>

      {/* Filter Bar & Search */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        {activeSkillFilter && (
          <div className="flex items-center justify-between px-3 py-2 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 rounded-xl text-xs">
            <span className="text-indigo-700 dark:text-indigo-300 font-medium">
              Filtered for skill: <strong className="font-bold underline">{activeSkillFilter}</strong>
            </span>
            <button
              onClick={handleResetFilters}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Clear filter
            </button>
          </div>
        )}

        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses by skill, keyword, or course title..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          {/* Platforms */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-semibold text-slate-500 mr-1">Platform:</span>
            {platforms.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatformFilter(p)}
                className={`px-2.5 py-1 rounded-lg font-medium transition ${
                  platformFilter === p
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Difficulty */}
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-slate-500 mr-1">Level:</span>
            {difficulties.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDifficultyFilter(d)}
                className={`px-2.5 py-1 rounded-lg font-medium transition ${
                  difficultyFilter === d
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Course Cards Grid */}
      {loading ? (
        <div className="py-20 text-center text-slate-400 text-sm">Loading course recommendations...</div>
      ) : courses.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 space-y-3">
          <p>No courses found matching your criteria.</p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, idx) => {
            const isCompleted = course.status === 'completed';
            const isSaved = course.is_saved;
            const isBusy = actionLoading === course.course_name;

            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-md transition-all group"
              >
                <div className="space-y-3">
                  {/* Badge row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900">
                      {course.platform}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{course.rating}</span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {course.course_name}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Metadata */}
                  <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Skill: <strong className="text-slate-700 dark:text-slate-300">{course.skill_name}</strong></span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  {/* Status Indicator */}
                  {isSaved && (
                    <div className="pt-2">
                      <div className="flex justify-between text-[11px] font-semibold text-slate-500 mb-1">
                        <span>Status: {isCompleted ? 'Completed' : 'In Progress'}</span>
                        <span>{course.progress_percentage || 50}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isCompleted ? 'bg-emerald-500' : 'bg-indigo-600'}`}
                          style={{ width: `${course.progress_percentage || 50}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <a
                    href={course.course_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <span>Open Course</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleComplete(course.course_name)}
                      className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition ${
                        isCompleted
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                      title={isCompleted ? 'Mark incomplete' : 'Mark completed'}
                    >
                      <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-emerald-600' : 'text-slate-400'}`} />
                      <span className="hidden sm:inline">{isCompleted ? 'Done' : 'Complete'}</span>
                    </button>

                    {!isSaved && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleSaveCourse(course.course_name)}
                        className="p-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 hover:text-indigo-600 transition"
                        title="Save to learning list"
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
