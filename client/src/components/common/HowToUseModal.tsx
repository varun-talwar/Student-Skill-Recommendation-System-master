import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Compass,
  User,
  ClipboardCheck,
  SplitSquareVertical,
  Sparkles,
  Route,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  ExternalLink,
  ChevronRight,
  BookOpen,
  Briefcase
} from 'lucide-react';

interface HowToUseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToUseModal: React.FC<HowToUseModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'steps' | 'features' | 'faq'>('steps');
  const [selectedStep, setSelectedStep] = useState<number>(0);

  if (!isOpen) return null;

  const steps = [
    {
      step: 1,
      title: 'Complete Your Student Profile',
      tagline: 'Set up your academic details & career aspirations',
      icon: User,
      color: 'from-blue-500 to-indigo-600',
      badge: 'First Step',
      path: '/profile',
      actionText: 'Go to Profile',
      description:
        'Fill in your college name, department, semester, CGPA, and your key career goals and interests. Your profile information forms the foundation for all personalized AI recommendations.',
      highlights: [
        'Increases your Profile Completion bar up to 100%',
        'Helps AI tailor recommendations specifically for your semester & background',
        'Stores your target roles and skill preferences'
      ]
    },
    {
      step: 2,
      title: 'Take Skill Assessments',
      tagline: 'Benchmark your current strengths & level',
      icon: ClipboardCheck,
      color: 'from-emerald-500 to-teal-600',
      badge: 'Evaluation',
      path: '/assessment',
      actionText: 'Start Assessment',
      description:
        'Answer diagnostic questions across programming languages, system design, web development, data analysis, and core computer science subjects.',
      highlights: [
        'Assesses Beginner, Intermediate, and Advanced proficiency levels',
        'Provides instant score breakdown & topic feedback',
        'Identifies exact areas that require improvement'
      ]
    },
    {
      step: 3,
      title: 'Review Skill Gap Analysis',
      tagline: 'Compare where you are vs. industry requirements',
      icon: SplitSquareVertical,
      color: 'from-purple-500 to-pink-600',
      badge: 'Insight',
      path: '/gap-analysis',
      actionText: 'Analyze Gaps',
      description:
        'Select your target role (e.g., Full Stack Developer, Data Scientist, Cloud Architect) to see a side-by-side gap analysis between your current skill level and industry expectations.',
      highlights: [
        'Identifies missing critical skills and secondary proficiencies',
        'Shows priority levels for what to learn first',
        'Directly connects to targeted courses and project ideas'
      ]
    },
    {
      step: 4,
      title: 'Explore AI Matches & Recommendations',
      tagline: 'Discover high-match career paths tailored to you',
      icon: Sparkles,
      color: 'from-amber-500 to-orange-600',
      badge: 'AI Powered',
      path: '/recommendations',
      actionText: 'Explore Matches',
      description:
        'SkillPath AI synthesizes your profile, assessment scores, and interests to generate personalized career recommendations with calculated match percentages.',
      highlights: [
        'See high-percentage career matches with salary insights & industry demand',
        'Get tailored course suggestions and skill-building projects',
        'Filter recommendations by domain or career track'
      ]
    },
    {
      step: 5,
      title: 'Follow Structured Learning Paths',
      tagline: 'Step-by-step roadmaps from beginner to job-ready',
      icon: Route,
      color: 'from-cyan-500 to-blue-600',
      badge: 'Actionable',
      path: '/learning-paths',
      actionText: 'View Roadmaps',
      description:
        'Follow curated, milestone-based learning paths with linked courses and hands-on portfolio projects to systematically build your skills.',
      highlights: [
        'Follow clear phases: Foundations → Intermediate → Capstone Project',
        'Enroll in recommended courses and practice exercises',
        'Build real-world projects to showcase in your portfolio'
      ]
    },
    {
      step: 6,
      title: 'Track Your Growth & Milestones',
      tagline: 'Monitor your continuous improvement over time',
      icon: TrendingUp,
      color: 'from-violet-500 to-indigo-600',
      badge: 'Continuous',
      path: '/progress',
      actionText: 'Check Progress',
      description:
        'Review your dashboard and progress tracking charts to see skills gained, completed learning hours, course certificates, and career readiness scores.',
      highlights: [
        'Interactive radar charts and skill distribution breakdowns',
        'Track completed courses, projects, and quiz history',
        'Stay on track to land internships and full-time placement offers'
      ]
    }
  ];

  const features = [
    {
      title: 'Dashboard Overview',
      path: '/dashboard',
      icon: Compass,
      desc: 'Central command center showing your stats, career match charts, skill distributions, and quick shortcuts.'
    },
    {
      title: 'Student Profile',
      path: '/profile',
      icon: User,
      desc: 'Manage your personal info, academic credentials, and career goals to keep AI suggestions accurate.'
    },
    {
      title: 'Skill Assessment',
      path: '/assessment',
      icon: ClipboardCheck,
      desc: 'Interactive quiz tests to discover your current competency baseline.'
    },
    {
      title: 'Skill Gap Analysis',
      path: '/gap-analysis',
      icon: SplitSquareVertical,
      desc: 'Visual comparison between your skill set and real-world job requirements.'
    },
    {
      title: 'AI Matches',
      path: '/recommendations',
      icon: Sparkles,
      desc: 'AI-driven career suggestions matched with top hiring trends.'
    },
    {
      title: 'Learning Paths',
      path: '/learning-paths',
      icon: Route,
      desc: 'Guided roadmaps with milestones, curated learning resources, and milestones.'
    },
    {
      title: 'Courses & Projects',
      path: '/courses',
      icon: BookOpen,
      desc: 'Curated courses and portfolio-worthy project guides to prove your abilities.'
    },
    {
      title: 'Career Opportunities',
      path: '/careers',
      icon: Briefcase,
      desc: 'Explore job profiles, salary expectations, required skills, and market demand.'
    }
  ];

  const faqs = [
    {
      q: 'How do I reach 100% profile completion?',
      a: 'Go to "My Profile" and complete all fields: college name, department, semester, CGPA, target career goals, and interests. Each section adds 20% to your profile score.'
    },
    {
      q: 'How are AI Career Recommendations calculated?',
      a: 'Our AI engine compares your verified assessment scores, completed courses, stated interests, and academic background against industry benchmark profiles to calculate percentage compatibility.'
    },
    {
      q: 'Can I retake assessments if I want to improve my score?',
      a: 'Yes! You can retake skill assessments at any time. Your latest scores will automatically update your dashboard analytics, radar charts, and career matches.'
    },
    {
      q: 'How do I toggle Dark / Light mode?',
      a: 'Use the sun/moon icon located at the top right of the navigation header bar to switch modes anytime.'
    }
  ];

  const handleNavigate = (path: string) => {
    onClose();
    navigate(path);
  };

  const curr = steps[selectedStep];
  const StepIcon = curr.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50/50 via-white to-purple-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                How to Use SkillPath AI
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Your complete guide to navigating the platform and accelerating your career
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 px-6 bg-slate-50/50 dark:bg-slate-900/50">
          <button
            onClick={() => setActiveTab('steps')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'steps'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            Step-by-Step Workflow
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'features'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Feature Directory
          </button>
          <button
            onClick={() => setActiveTab('faq')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'faq'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            Quick Tips & FAQs
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* TAB 1: STEP-BY-STEP WORKFLOW */}
          {activeTab === 'steps' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Step Selector List (Left 5 cols) */}
              <div className="md:col-span-5 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Recommended Roadmap
                </p>
                {steps.map((item, idx) => {
                  const ItemIcon = item.icon;
                  const isSelected = selectedStep === idx;
                  return (
                    <button
                      key={item.step}
                      onClick={() => setSelectedStep(idx)}
                      className={`w-full text-left p-3 rounded-xl border transition-all flex items-center gap-3 ${
                        isSelected
                          ? 'bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-700 shadow-sm'
                          : 'bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 bg-gradient-to-tr ${item.color}`}
                      >
                        <ItemIcon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase">
                            Step {item.step}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                            {item.badge}
                          </span>
                        </div>
                        <p
                          className={`text-xs font-semibold truncate ${
                            isSelected
                              ? 'text-indigo-600 dark:text-indigo-300'
                              : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {item.title}
                        </p>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected
                            ? 'text-indigo-600 dark:text-indigo-400 translate-x-0.5'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Step Detail Card (Right 7 cols) */}
              <div className="md:col-span-7 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md bg-gradient-to-tr ${curr.color}`}
                    >
                      <StepIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                          Step {curr.step} of {steps.length}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full font-medium bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                          {curr.badge}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                        {curr.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                    {curr.tagline}
                  </p>

                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 mb-4">
                    {curr.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Why this matters:
                    </p>
                    {curr.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-700/60 flex items-center justify-between">
                  <div className="flex gap-2">
                    <button
                      disabled={selectedStep === 0}
                      onClick={() => setSelectedStep((prev) => Math.max(0, prev - 1))}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      Previous
                    </button>
                    <button
                      disabled={selectedStep === steps.length - 1}
                      onClick={() => setSelectedStep((prev) => Math.min(steps.length - 1, prev + 1))}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      Next
                    </button>
                  </div>

                  <button
                    onClick={() => handleNavigate(curr.path)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-600/30 transition-all hover:scale-105"
                  >
                    <span>{curr.actionText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: FEATURE DIRECTORY */}
          {activeTab === 'features' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feat) => {
                const FeatIcon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    onClick={() => handleNavigate(feat.path)}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                          <FeatIcon className="w-4 h-4" />
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {feat.title}
                        </h4>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: QUICK TIPS & FAQS */}
          {activeTab === 'faq' && (
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40"
                >
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-2">
                    <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs">
                      Q
                    </span>
                    {faq.q}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 pl-7 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <p className="text-[11px] text-slate-400">
            Tip: You can re-open this anytime using the <span className="font-semibold text-slate-600 dark:text-slate-300">"How to Use"</span> button in the top bar.
          </p>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
};
