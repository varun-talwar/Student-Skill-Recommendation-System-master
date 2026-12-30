import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  User,
  ClipboardCheck,
  SplitSquareVertical,
  Sparkles,
  Route,
  BookOpen,
  FolderGit2,
  Briefcase,
  TrendingUp,
  Settings,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  HelpCircle,
  Award,
  Zap,
  Target,
  BarChart3,
  Lightbulb,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';

export const HowToUsePage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('workflow');
  const [completedSteps, setCompletedSteps] = useState<{ [key: number]: boolean }>({});

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepNumber]: !prev[stepNumber]
    }));
  };

  const workflowSteps = [
    {
      num: 1,
      title: 'Complete Your Student Profile',
      path: '/profile',
      icon: User,
      badge: 'Foundation',
      gradient: 'from-blue-600 to-indigo-600',
      description: 'Your profile is the single source of truth that powers SkillPath AI. Providing accurate information ensures the recommendation engine tailors everything specifically to your background.',
      checklist: [
        'Fill in College Name, Department, Current Semester, and CGPA',
        'Add your primary career goals (e.g., Full Stack Developer, AI Engineer)',
        'List your current interests and domains of enthusiasm',
        'Watch your Profile Completion reach 100%'
      ],
      proTip: 'A profile with updated CGPA and semester receives significantly more accurate salary projections and company placement suggestions.'
    },
    {
      num: 2,
      title: 'Take the Skill Assessment',
      path: '/assessment',
      icon: ClipboardCheck,
      badge: 'Evaluation',
      gradient: 'from-emerald-600 to-teal-600',
      description: 'Benchmark your current technical abilities across coding, system concepts, and analytical thinking through structured diagnostic tests.',
      checklist: [
        'Choose a topic or general diagnostic quiz',
        'Answer questions without guessing to get an honest skill baseline',
        'Review your instant score breakdown and proficiency rating (Beginner / Intermediate / Advanced)',
        'Scores automatically reflect on your dashboard charts'
      ],
      proTip: 'You can retake assessments at any time as you study new courses to see your skill levels rise.'
    },
    {
      num: 3,
      title: 'Analyze Your Skill Gaps',
      path: '/gap-analysis',
      icon: SplitSquareVertical,
      badge: 'Strategic Insight',
      gradient: 'from-purple-600 to-pink-600',
      description: 'Discover the exact delta between your current capabilities and the technical benchmarks demanded by hiring managers in top tech firms.',
      checklist: [
        'Select your desired dream role (e.g., Machine Learning Engineer, Cloud Architect)',
        'Inspect your Match Percentage and high-priority missing skills',
        'Review the required vs. current proficiency comparison chart',
        'Click directly on any gap skill to view linked courses'
      ],
      proTip: 'Focus first on "Critical Priority" gaps — mastering those 2 or 3 skills delivers the fastest boost to your employability.'
    },
    {
      num: 4,
      title: 'Explore AI Matches & Recommendations',
      path: '/recommendations',
      icon: Sparkles,
      badge: 'AI Engine',
      gradient: 'from-amber-500 to-orange-600',
      description: 'Let our intelligent recommendation engine match your verified skills and academic record with real-world tech careers.',
      checklist: [
        'Browse top career matches scored with percentage affinity (e.g. 85% Match)',
        'Check average entry-level and experienced salary ranges in India / US',
        'View curated skill recommendations tailored for you',
        'Bookmark careers that align with your long-term ambitions'
      ],
      proTip: 'Recommendations update dynamically when you complete courses, finish projects, or re-take assessments.'
    },
    {
      num: 5,
      title: 'Follow Structured Learning Paths',
      path: '/learning-paths',
      icon: Route,
      badge: 'Step-by-Step Roadmap',
      gradient: 'from-cyan-600 to-blue-600',
      description: 'No more guessing what to learn next. Structured 4-phase learning paths guide you from foundational syntax to job-ready production expertise.',
      checklist: [
        'Phase 1: Foundations & Core Concepts',
        'Phase 2: Intermediate Frameworks & Architecture',
        'Phase 3: Advanced Optimization & Production Standards',
        'Phase 4: Capstone Portfolio Projects & Interview Preparation'
      ],
      proTip: 'Follow one learning path at a time to maintain focus and build deep competency.'
    },
    {
      num: 6,
      title: 'Enroll in Courses & Build Projects',
      path: '/courses',
      icon: BookOpen,
      badge: 'Practical Execution',
      gradient: 'from-violet-600 to-purple-600',
      description: 'Access curated courses and build practical, resume-worthy projects with clear instructions and source code guidelines.',
      checklist: [
        'Enroll in recommended courses matching your gap analysis',
        'Head over to the Projects tab (/projects) to pick real-world builds',
        'Push code to GitHub and attach links to your portfolio',
        'Mark tasks as completed to log study hours'
      ],
      proTip: 'Employers value GitHub projects with clean READMEs more than passive video completion certificates.'
    },
    {
      num: 7,
      title: 'Explore Career Opportunities & Market Demand',
      path: '/careers',
      icon: Briefcase,
      badge: 'Job Market Intel',
      gradient: 'from-emerald-600 to-green-600',
      description: 'Stay ahead of hiring cycles with detailed insights on job descriptions, hiring growth trends, salary brackets, and demanded toolsets.',
      checklist: [
        'Filter careers by domain: AI, Web Dev, Cloud, Cybersecurity, Data Science',
        'Review standard technical stack requirements for each role',
        'Check salary expectations across various career stages',
        'Identify target companies that hire for those positions'
      ],
      proTip: 'Compare multiple careers to find overlapping skills, giving you maximum versatility.'
    },
    {
      num: 8,
      title: 'Track Analytics & Progress Over Time',
      path: '/progress',
      icon: TrendingUp,
      badge: 'Continuous Growth',
      gradient: 'from-indigo-600 to-sky-600',
      description: 'Visualize your improvement with interactive radar charts, skill distributions, milestone trackers, and study hour statistics.',
      checklist: [
        'Check your radar chart for balanced technical and soft skills',
        'Inspect your overall progress percentage towards career readiness',
        'Review recent assessment history and score trajectories',
        'Celebrate milestones as you advance from Beginner to Advanced'
      ],
      proTip: 'Consistently logging just 5-7 hours per week compounds into dramatic skill advancement over a college semester.'
    }
  ];

  const navigationDirectory = [
    { name: 'Dashboard', path: '/dashboard', icon: Target, desc: 'Your home command center with summarized metrics, top career match, and skill radar chart.' },
    { name: 'My Profile', path: '/profile', icon: User, desc: 'Manage college info, semester, GPA, interests, and target roles.' },
    { name: 'Skill Assessment', path: '/assessment', icon: ClipboardCheck, desc: 'Diagnostic tests to benchmark technical competencies.' },
    { name: 'Skill Gap Analysis', path: '/gap-analysis', icon: SplitSquareVertical, desc: 'Side-by-side gap analysis between your current skill level and target roles.' },
    { name: 'Recommendations', path: '/recommendations', icon: Sparkles, desc: 'AI-generated career matches, salary benchmarks, and targeted learning tasks.' },
    { name: 'Learning Paths', path: '/learning-paths', icon: Route, desc: 'Step-by-step phased roadmaps from fundamentals to job placement.' },
    { name: 'Courses', path: '/courses', icon: BookOpen, desc: 'Curated courses covering theory, practice, and practical tools.' },
    { name: 'Projects', path: '/projects', icon: FolderGit2, desc: 'Production-grade project prompts to showcase in your portfolio.' },
    { name: 'Career Opportunities', path: '/careers', icon: Briefcase, desc: 'In-depth job market trends, salary distributions, and hiring demand.' },
    { name: 'Progress Tracking', path: '/progress', icon: TrendingUp, desc: 'Visual analytics, radar charts, and achievement milestones.' },
    { name: 'Settings', path: '/settings', icon: Settings, desc: 'Configure application preferences, security, and account settings.' }
  ];

  const faqs = [
    {
      q: 'How does SkillPath AI determine my top career matches?',
      a: 'The recommendation engine calculates a multidimensional affinity score combining your verified quiz scores, academic department, completed courses, and stated interests with current industry competency profiles.'
    },
    {
      q: 'How do I get my profile to 100% completion?',
      a: 'Navigate to My Profile (/profile) and provide all fields: College Name, Department, Semester, CGPA, at least one Career Goal, and at least one Skill Interest. Each section accounts for 20%.'
    },
    {
      q: 'Can I retake assessments if I scored low?',
      a: 'Yes, assessments can be retaken at any time. Your dashboard and gap analysis will automatically recalculate with your latest scores.'
    },
    {
      q: 'What is the fastest way to get job-ready?',
      a: 'Follow the 4-phase Learning Path for your top-matched career, bridge the critical priority gap skills, and complete at least 2 hands-on portfolio projects with public GitHub repositories.'
    },
    {
      q: 'Where do I find the dark mode toggle?',
      a: 'The theme switcher (sun/moon icon) is located at the top-right corner of the dashboard header navigation on every page.'
    }
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-900 text-white p-8 sm:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold text-cyan-200">
            <Compass className="w-4 h-4 text-cyan-300" />
            <span>Master User Guide & Platform Walkthrough</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            How to Use SkillPath AI
          </h1>
          <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
            Welcome to your comprehensive guide. SkillPath AI is an intelligent career guidance platform designed to evaluate your skills, identify gaps against industry demands, and guide you step-by-step toward top tech internships and job offers.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white text-indigo-700 hover:bg-slate-100 shadow transition-transform hover:scale-105"
            >
              <span>Back to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#step-1"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white/15 hover:bg-white/25 border border-white/30 text-white transition-colors"
            >
              <span>Start Interactive Tour</span>
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-2 shadow-sm gap-2">
        <button
          onClick={() => setActiveSection('workflow')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            activeSection === 'workflow'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>8-Step Success Workflow</span>
        </button>
        <button
          onClick={() => setActiveSection('features')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            activeSection === 'features'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Feature & Navigation Index</span>
        </button>
        <button
          onClick={() => setActiveSection('faqs')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            activeSection === 'faqs'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Tips & Frequently Asked Questions</span>
        </button>
      </div>

      {/* SECTION 1: 8-STEP SUCCESS WORKFLOW */}
      {activeSection === 'workflow' && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Your Roadmap to Career Mastery
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Follow these 8 steps sequentially to extract 100% value from the platform.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>{Object.values(completedSteps).filter(Boolean).length} of {workflowSteps.length} Steps Marked Read</span>
            </div>
          </div>

          <div className="space-y-6">
            {workflowSteps.map((step) => {
              const StepIcon = step.icon;
              const isChecked = completedSteps[step.num];

              return (
                <div
                  key={step.num}
                  id={`step-${step.num}`}
                  className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-5"
                >
                  {/* Step Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md bg-gradient-to-tr ${step.gradient}`}
                      >
                        <StepIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            Step 0{step.num}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {step.badge}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleStep(step.num)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                          isChecked
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                        }`}
                      >
                        <CheckCircle2 className={`w-3.5 h-3.5 ${isChecked ? 'text-emerald-600' : 'text-slate-400'}`} />
                        <span>{isChecked ? 'Completed' : 'Mark as Done'}</span>
                      </button>

                      <Link
                        to={step.path}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-all hover:scale-105"
                      >
                        <span>Open Page</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>

                  {/* Checklist & Pro Tip Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {/* Key Actions Checklist */}
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        <span>Actionable Checklist</span>
                      </p>
                      <ul className="space-y-2">
                        {step.checklist.map((item, i) => (
                          <li key={i} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pro Tip Callout */}
                    <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                        <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        <span>Pro Tip</span>
                      </p>
                      <p className="text-xs text-amber-900 dark:text-amber-200/90 leading-relaxed">
                        {step.proTip}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 2: FEATURE DIRECTORY */}
      {activeSection === 'features' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Complete Platform Feature Map
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Quick access directory of every section and capability in SkillPath AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {navigationDirectory.map((item) => {
              const ItemIcon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-lg transition-all group flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <ItemIcon className="w-5 h-5" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    <span>Navigate to {item.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 3: FAQS */}
      {activeSection === 'faqs' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Frequently Asked Questions & Best Practices
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Get answers to common questions about scoring, AI models, and student advancement.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-xs"
              >
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 flex items-center justify-center text-xs font-bold shrink-0">
                    Q
                  </span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-8 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          {/* Quick Help Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/40 dark:to-purple-950/40 border border-indigo-200 dark:border-indigo-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Ready to begin your journey?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Start by checking your current profile completeness or take your first assessment.
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                to="/profile"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-slate-50 shadow-xs transition-colors"
              >
                Update Profile
              </Link>
              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition-colors"
              >
                Go to Dashboard
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default HowToUsePage;
