import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Code,
  Award,
  Compass,
  TrendingUp,
  Sparkles,
  ArrowRight,
  BookOpen,
  FolderGit2,
  CheckCircle2,
  Clock,
  Layers,
  AlertTriangle,
  Play,
  RotateCcw
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { ProgressSummary, RecommendationResponse } from '../types';

export const DashboardPage: React.FC = () => {
  const { user, profile, theme } = useAuth();
  const [progressData, setProgressData] = useState<ProgressSummary | null>(null);
  const [recommendation, setRecommendation] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const isDark = theme === 'dark';

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [progRes, recRes] = await Promise.all([
          api.progress.getSummary(),
          api.recommendations.get(false)
        ]);
        setProgressData(progRes);
        setRecommendation(recRes.data);
      } catch (err) {
        console.error('Error loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const cardBg = isDark ? 'bg-[#2d2d2d] border border-[#404040]' : 'bg-white border border-gray-200';
  const cardText = isDark ? 'text-white' : 'text-gray-900';
  const cardMuted = isDark ? 'text-gray-400' : 'text-gray-600';
  const innerBg = isDark ? 'bg-[#404040]' : 'bg-gray-50';
  const innerText = isDark ? 'text-yellow-400' : 'text-indigo-600';
  const listItemBg = isDark ? 'bg-[#404040]' : 'bg-gray-50';
  const listItemBorder = isDark ? 'border-[#404040]' : 'border-gray-200';
  const emptyState = isDark ? 'text-gray-400' : 'text-gray-500';

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-3 transition-colors duration-300">
        <div className="w-10 h-10 border-4 border-[#FBBF24] border-t-transparent rounded-full animate-spin" />
        <p className={`text-sm font-medium transition-colors duration-300 ${cardMuted}`}>
          Loading your learning workspace...
        </p>
      </div>
    );
  }

  const summary = progressData?.summary || {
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

  const topCareer = recommendation?.top_career;

  const careerChartData = (recommendation?.career_matches || []).slice(0, 5).map((c) => ({
    name: c.title.replace('Developer', 'Dev').replace('Engineer', 'Eng'),
    match: c.match_percentage,
    fullName: c.title
  }));

  const skillsPieData = progressData?.skills_distribution || [
    { name: 'Beginner', value: 1 },
    { name: 'Intermediate', value: 4 },
    { name: 'Advanced', value: 0 }
  ];

  const PIE_COLORS = ['#38BDF8', '#6366F1', '#10B981'];

  const softSkillsData = (progressData?.soft_skills || []).map((s) => ({
    subject: s.skill_name,
    proficiency: s.proficiency_level === 'Advanced' ? 100 : s.proficiency_level === 'Intermediate' ? 70 : 40,
    fullMark: 100
  }));

  const techSkillsData = (progressData?.technical_skills || []).slice(0, 6).map((s) => ({
    name: s.skill_name,
    level: s.proficiency_level === 'Advanced' ? 95 : s.proficiency_level === 'Intermediate' ? 70 : 40
  }));

  return (
    <div className="space-y-8 transition-colors duration-300">
      {topCareer && (
        <div className={`relative overflow-hidden rounded-2xl ${isDark ? 'bg-[#2d2d2d] border border-[#404040] text-white' : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-800 text-white'} shadow-lg p-6 sm:p-8`}>
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 ${isDark ? 'bg-yellow-400/10' : 'bg-white/20'} rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${isDark ? 'bg-[#404040] border border-[#404040]' : 'bg-white/20'} text-xs font-semibold ${isDark ? 'text-gray-300' : 'text-blue-200'}`}>
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                <span>AI Recommendation Engine Highlight</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Top Matched Career: {topCareer.title} ({topCareer.match_percentage}% Match)
              </h2>
              <p className={`${cardMuted} text-sm leading-relaxed`}>
                {topCareer.short_desc} Your current skill set aligns strongly. Next, bridge your gaps in{' '}
                <span className={`${cardText} font-bold underline decoration-yellow-400`}>
                  {topCareer.missing_skills.slice(0, 3).join(', ') || 'specialized tools'}
                </span>{' '}
                to accelerate your job readiness.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/gap-analysis"
                className="px-5 py-2.5 rounded-lg font-semibold text-xs sm:text-sm bg-yellow-400 text-[#1a1a1a] hover:bg-yellow-300 shadow-lg shadow-yellow-400/30 transition-all hover:scale-105"
              >
                Inspect Skill Gap
              </Link>
              <Link
                to="/learning-paths"
                className={`px-5 py-2.5 rounded-lg font-semibold text-xs sm:text-sm ${isDark ? 'bg-[#404040] border border-[#404040] text-white hover:bg-[#4a4a4a]' : 'bg-white text-indigo-700 border border-indigo-200 hover:bg-gray-100'} transition-all`}
              >
                View 4-Phase Roadmap
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className={`p-5 rounded-2xl ${cardBg} shadow-lg flex items-center justify-between`}>
          <div className="space-y-1">
            <p className={`text-xs font-semibold ${cardMuted} uppercase tracking-wider`}>Total Skills</p>
            <p className={`text-2xl sm:text-3xl font-extrabold ${cardText}`}>
              {summary.total_skills}
            </p>
            <p className={`text-[11px] ${isDark ? 'text-yellow-400' : 'text-emerald-600'} font-medium`}>
              +{summary.skills_improved} Intermediate or above
            </p>
          </div>
          <div className={`w-12 h-12 rounded-xl ${innerBg} ${innerText} flex items-center justify-center`}>
            <Code className="w-6 h-6" />
          </div>
        </div>

        <div className={`p-5 rounded-2xl ${cardBg} shadow-lg flex items-center justify-between`}>
          <div className="space-y-1">
            <p className={`text-xs font-semibold ${cardMuted} uppercase tracking-wider`}>Dominant Skill Level</p>
            <p className={`text-2xl sm:text-3xl font-extrabold ${cardText}`}>
              {skillsPieData.find((d) => d.value > 0)?.name || 'Intermediate'}
            </p>
            <p className={`text-[11px] ${cardMuted}`}>
              {skillsPieData.map((d) => `${d.value} ${d.name[0]}`).join(' • ')}
            </p>
          </div>
          <div className={`w-12 h-12 rounded-xl ${innerBg} ${isDark ? 'text-yellow-400' : 'text-purple-600'} flex items-center justify-center`}>
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div className={`p-5 rounded-2xl ${cardBg} shadow-lg flex items-center justify-between`}>
          <div className="space-y-1">
            <p className={`text-xs font-semibold ${cardMuted} uppercase tracking-wider`}>Matching Careers</p>
            <p className={`text-2xl sm:text-3xl font-extrabold ${cardText}`}>
              {recommendation?.career_matches?.length || 10}
            </p>
            <p className={`text-[11px] ${cardMuted} font-medium`}>
              Top: {topCareer?.title || 'Data Scientist'}
            </p>
          </div>
          <div className={`w-12 h-12 rounded-xl ${innerBg} ${innerText} flex items-center justify-center`}>
            <Compass className="w-6 h-6" />
          </div>
        </div>

        <div className={`p-5 rounded-2xl ${cardBg} shadow-lg flex items-center justify-between`}>
          <div className="space-y-1">
            <p className={`text-xs font-semibold ${cardMuted} uppercase tracking-wider`}>Learning Progress</p>
            <p className={`text-2xl sm:text-3xl font-extrabold ${cardText}`}>
              {summary.overall_progress}%
            </p>
            <p className={`text-[11px] ${cardMuted}`}>
              {summary.learning_hours} total learning hours
            </p>
          </div>
          <div className={`w-12 h-12 rounded-xl ${innerBg} ${isDark ? 'text-yellow-400' : 'text-emerald-600'} flex items-center justify-center`}>
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`p-6 rounded-2xl ${cardBg} shadow-lg space-y-4`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`font-bold ${cardText} text-base`}>Career Match Benchmarks</h3>
              <p className={`text-xs ${cardMuted}`}>Real algorithmic suitability based on your skill portfolio</p>
            </div>
            <Link to="/careers" className={`text-xs font-semibold ${isDark ? 'text-gray-300 hover:text-white' : 'text-indigo-600 hover:text-indigo-700'} hover:underline transition`}>
              View All
            </Link>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={careerChartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={90} />
                <Tooltip
                  formatter={(val: any) => [`${val}% Match`, 'Career Match']}
                  contentStyle={{ backgroundColor: isDark ? '#2d2d2d' : '#ffffff', borderColor: isDark ? '#404040' : '#cbd5e1', borderRadius: 8, color: isDark ? '#fff' : '#0f172a' }}
                />
                <Bar dataKey="match" fill="#22d3ee" radius={[0, 6, 6, 0]}>
                  {careerChartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={index === 0 ? '#22d3ee' : index === 1 ? '#fbbf24' : '#38BDF8'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`p-6 rounded-2xl ${cardBg} shadow-lg space-y-4`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`font-bold ${cardText} text-base`}>Technical Skills Index</h3>
              <p className={`text-xs ${cardMuted}`}>Proficiency rating across your added core technologies</p>
            </div>
            <Link to="/profile" className={`text-xs font-semibold ${isDark ? 'text-gray-300 hover:text-white' : 'text-indigo-600 hover:text-indigo-700'} hover:underline transition`}>
              Manage Skills
            </Link>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={techSkillsData} margin={{ top: 15, right: 15, left: -15, bottom: 20 }}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" />
                <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(val: any) => [`${val}%`, 'Proficiency']}
                  contentStyle={{ backgroundColor: isDark ? '#2d2d2d' : '#ffffff', borderColor: isDark ? '#404040' : '#cbd5e1', borderRadius: 8, color: isDark ? '#fff' : '#0f172a' }}
                />
                <Bar dataKey="level" fill="#fbbf24" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`p-6 rounded-2xl ${cardBg} shadow-lg space-y-4`}>
          <div>
            <h3 className={`font-bold ${cardText} text-base`}>Soft Skills & Employability</h3>
            <p className={`text-xs ${cardMuted}`}>Verified strengths in communication, problem solving & leadership</p>
          </div>

          <div className="h-64 w-full">
            {softSkillsData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={softSkillsData} margin={{ top: 10, right: 20, left: 20, bottom: 10 }}>
                  <PolarGrid stroke={isDark ? '#ffffff' : '#cbd5e1'} strokeDasharray="3 3" opacity={isDark ? 0.3 : 1} />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }} />
                  <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Proficiency" dataKey="proficiency" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.4} />
                  <Tooltip
                    contentStyle={{ backgroundColor: isDark ? '#2d2d2d' : '#ffffff', borderColor: isDark ? '#404040' : '#cbd5e1', borderRadius: 8, color: isDark ? '#fff' : '#0f172a' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className={`h-full flex flex-col items-center justify-center text-center ${emptyState} space-y-2`}>
                <p className="text-xs">No soft skills added yet.</p>
                <Link to="/profile" className={`${isDark ? 'text-white font-semibold underline hover:text-yellow-400' : 'text-indigo-600 font-semibold underline hover:text-indigo-700'} transition`}>
                  Add Soft Skills in Profile
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className={`p-6 rounded-2xl ${cardBg} shadow-lg space-y-4`}>
          <div>
            <h3 className={`font-bold ${cardText} text-base`}>Proficiency Tiers</h3>
            <p className={`text-xs ${cardMuted}`}>Distribution between Beginner, Intermediate & Advanced</p>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={skillsPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {skillsPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: isDark ? '#2d2d2d' : '#ffffff', borderColor: isDark ? '#404040' : '#cbd5e1', borderRadius: 8, color: isDark ? '#fff' : '#0f172a' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-7 p-6 rounded-2xl ${cardBg} shadow-lg space-y-4`}>
          <div className="flex items-center justify-between">
            <h3 className={`font-bold ${cardText} text-base flex items-center gap-2`}>
              <Sparkles className={`w-4 h-4 ${isDark ? 'text-yellow-400' : 'text-indigo-600'}`} />
              <span>Recommended Next Learning Steps</span>
            </h3>
            <Link to="/courses" className={`text-xs font-semibold ${isDark ? 'text-white hover:text-yellow-400' : 'text-indigo-600 hover:text-indigo-700'} underline transition`}>
              Explore Courses
            </Link>
          </div>

          <div className="space-y-3">
            {(recommendation?.recommended_courses || []).slice(0, 3).map((course, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border ${listItemBorder} ${listItemBg} hover:border-gray-300 transition flex items-center justify-between gap-4`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${isDark ? 'bg-[#404040] text-yellow-400 border border-[#404040]' : 'bg-indigo-100 text-indigo-700'}`}>
                      {course.platform}
                    </span>
                    <span className={`text-xs ${cardMuted}`}>• {course.duration}</span>
                  </div>
                  <h4 className={`text-sm font-semibold ${cardText}`}>{course.course_name}</h4>
                  <p className={`text-xs ${cardMuted} line-clamp-1`}>{course.reason}</p>
                </div>
                <a
                  href={course.course_url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-yellow-400 text-[#1a1a1a] hover:bg-yellow-300 flex-shrink-0 transition"
                >
                  Start
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className={`lg:col-span-5 p-6 rounded-2xl ${cardBg} shadow-lg space-y-5`}>
          <div className="flex items-center justify-between">
            <h3 className={`font-bold ${cardText} text-base`}>Skill Assessment</h3>
            <Link to="/assessment" className={`text-xs font-semibold ${isDark ? 'text-white hover:text-yellow-400' : 'text-indigo-600 hover:text-indigo-700'} underline transition`}>
              {summary.latest_assessment_score !== null ? 'Retake' : 'Take Quiz'}
            </Link>
          </div>

          {summary.latest_assessment_score !== null ? (
            <div className="p-4 rounded-2xl bg-gradient-to-tr from-yellow-400/10 via-blue-500/10 to-indigo-500/10 border border-gray-300/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-yellow-400">Latest Assessment Score</span>
                <span className="text-xl font-extrabold text-white">{summary.latest_assessment_score}%</span>
              </div>
              <p className="text-xs text-gray-300">
                Verified high performance in Programming Knowledge & Logical Reasoning.
              </p>
              <Link
                to="/assessment"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold bg-white dark:bg-[#2d2d2d] text-[#1a1a1a] border border-gray-300 dark:border-[#404040] shadow-sm hover:bg-yellow-400 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Assessment</span>
              </Link>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-3 text-center">
              <p className="text-xs text-yellow-400 font-semibold">
                No verified quiz scores on record yet.
              </p>
              <p className="text-[11px] text-gray-400">
                Complete our 12-question diagnostic quiz to calibrate your career match accuracy.
              </p>
              <Link
                to="/assessment"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg text-xs font-bold bg-yellow-400 text-[#1a1a1a] shadow-lg shadow-yellow-400/30 hover:bg-yellow-300 transition"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Begin Assessment Quiz</span>
              </Link>
            </div>
          )}

          <div className="space-y-2 pt-1 border-t ${isDark ? 'border-[#404040]' : 'border-gray-200'}">
            <div className="flex items-center justify-between text-xs">
              <span className={`font-semibold ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Milestone Portfolio</span>
              <span className={`${cardText} font-bold`}>
                {summary.completed_projects} Projects Built
              </span>
            </div>
            <div className="w-full h-2 rounded-full ${isDark ? 'bg-[#404040]' : 'bg-gray-200'} overflow-hidden">
              <div
                className="h-full bg-yellow-400 rounded-full"
                style={{ width: `${Math.min(100, (summary.completed_projects / 5) * 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-gray-500">
              <span>Goal: 5 Portfolio Projects</span>
              <Link to="/projects" className={`${isDark ? 'text-white hover:text-yellow-400' : 'text-indigo-600 hover:text-indigo-700'} underline transition`}>
                Explore Projects →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
