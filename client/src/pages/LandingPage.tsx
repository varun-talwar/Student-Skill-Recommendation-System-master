import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Star,
  Users,
  Clock,
  Compass,
  Code2,
  Database,
  Cpu,
  Shield,
  Layers,
  Award,
  BarChart3,
  Terminal,
  ExternalLink
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';

export const LandingPage: React.FC = () => {
  const { demoLogin } = useAuth();
  const navigate = useNavigate();
  const [activeCourseCategory, setActiveCourseCategory] = useState<'all' | 'data' | 'ml' | 'ai' | 'cloud'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleDemo = async () => {
    try {
      await demoLogin();
      navigate('/dashboard');
    } catch (e) {
      console.error(e);
    }
  };

  const courses = [
    {
      id: 1,
      title: 'Python for Data Science & AI',
      category: 'data',
      categoryLabel: 'Data Science',
      level: 'Beginner to Intermediate',
      lessons: '38 Lessons',
      hours: '24 Hours',
      rating: '4.9',
      reviews: '2.4k',
      students: '1,840+',
      description: 'Master NumPy, Pandas, Data Cleaning, and Statistical Modeling with hands-on real-world datasets.',
      image: '/images/classroom.jpg',
      tag: 'Most Popular'
    },
    {
      id: 2,
      title: 'Machine Learning Foundations & Scikit-Learn',
      category: 'ml',
      categoryLabel: 'Machine Learning',
      level: 'Intermediate',
      lessons: '44 Lessons',
      hours: '32 Hours',
      rating: '4.95',
      reviews: '1.8k',
      students: '1,420+',
      description: 'Build predictive models, classification algorithms, regression pipelines, and cross-validation systems.',
      image: '/images/hero-student.jpg',
      tag: 'High Demand'
    },
    {
      id: 3,
      title: 'Deep Learning & Large Language Models (LLMs)',
      category: 'ai',
      categoryLabel: 'AI Engineering',
      level: 'Advanced',
      lessons: '52 Lessons',
      hours: '40 Hours',
      rating: '4.9',
      reviews: '980',
      students: '920+',
      description: 'Train PyTorch neural architectures, fine-tune transformer models, and deploy production generative AI.',
      image: '/images/collaboration.jpg',
      tag: 'Trending'
    },
    {
      id: 4,
      title: 'Modern SQL & Relational Database Mastery',
      category: 'data',
      categoryLabel: 'Data Science',
      level: 'All Levels',
      lessons: '28 Lessons',
      hours: '18 Hours',
      rating: '4.85',
      reviews: '1.2k',
      students: '2,100+',
      description: 'Complex joins, window functions, indexing strategies, and database query performance optimization.',
      image: '/images/workshop.jpg',
      tag: 'Core Essential'
    },
    {
      id: 5,
      title: 'Cloud MLOps & Production Model Deployment',
      category: 'cloud',
      categoryLabel: 'Cloud & MLOps',
      level: 'Intermediate to Advanced',
      lessons: '36 Lessons',
      hours: '26 Hours',
      rating: '4.9',
      reviews: '850',
      students: '780+',
      description: 'Docker containerization, CI/CD pipelines for ML models, AWS SageMaker, and automated model monitoring.',
      image: '/images/collaboration.jpg',
      tag: 'Job Ready'
    },
    {
      id: 6,
      title: 'Full-Stack AI Application Engineering',
      category: 'ai',
      categoryLabel: 'AI Engineering',
      level: 'Intermediate',
      lessons: '48 Lessons',
      hours: '34 Hours',
      rating: '4.92',
      reviews: '1.1k',
      students: '1,350+',
      description: 'Build end-to-end intelligent web applications integrating FastAPI, React, vector embeddings, and LLM APIs.',
      image: '/images/classroom.jpg',
      tag: 'Hot Skill'
    }
  ];

  const filteredCourses = activeCourseCategory === 'all'
    ? courses
    : courses.filter(c => c.category === activeCourseCategory);

  const faqs = [
    {
      q: 'Is Skillab free for collegiate students?',
      a: 'Yes, 100% free! All diagnostic skill assessments, automated gap matrices, curated university roadmaps, and project guides are freely accessible to students.'
    },
    {
      q: 'How does the AI career recommendation engine work?',
      a: 'Our algorithmic scoring engine compares your verified technical proficiencies, course completions, and semester goals against live industry job specifications to calculate match percentages and pinpoint missing skills.'
    },
    {
      q: 'Can I track both courses and hands-on projects?',
      a: 'Absolutely. Your student dashboard provides a centralized progress tracker measuring completed projects, learning hours, assessment scores, and dynamic skill growth charts.'
    },
    {
      q: 'How does Skillab bridge the gap between college and industry?',
      a: 'We map theoretical subjects (DSA, DBMS, Probability) to practical production tech stacks (React, PyTorch, SQL, Docker), providing guided capstone projects that boost student engineering resumes.'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar />

      {/* HERO SECTION - Matching the user's design */}
      <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-28 overflow-hidden">
        {/* Soft background warm glow */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-tr from-[#FF5E3A]/10 via-[#FF3B69]/10 to-indigo-500/5 blur-3xl rounded-full -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Hero Header */}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.18] font-sans">
              Master Data{' '}
              <span className="inline-flex items-center justify-center align-middle mx-1 w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-[#FF6B4A] via-[#FF3B69] to-[#E91E63] text-white shadow-lg shadow-rose-500/25">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
              </span>{' '}
              Science & AI
              <br />
              Through{' '}
              <span className="bg-gradient-to-r from-[#FF5E3A] via-[#FF3B69] to-[#E02476] bg-clip-text text-transparent font-extrabold">
                Real-World Practice
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
              Build job-ready AI and data skills through hands-on projects and expert mentorship.
              <br className="hidden sm:inline" /> Choose single courses or save more with our subscription plans.
            </p>

            {/* Hero Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#courses"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-[#FF5E3A] via-[#FF3B69] to-[#E02476] shadow-lg shadow-rose-500/25 hover:shadow-xl hover:shadow-rose-500/35 hover:scale-[1.02] transition-all text-sm sm:text-base text-center"
              >
                Explore Courses
              </a>

              <Link
                to="/register"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900/90 border border-slate-300/80 dark:border-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm transition-all text-sm sm:text-base text-center"
              >
                View Membership Plans
              </Link>
            </div>
          </div>

          {/* VISUAL CENTERPIECE: 3 Image Cards & 4 Floating Stat Badges */}
          <div className="mt-14 sm:mt-18 relative max-w-5xl mx-auto">
            {/* Symmetrical Floating Badges */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6 lg:mb-0 lg:absolute lg:inset-x-0 lg:-top-6 z-20 pointer-events-none">
              {/* Badge 1: Top-Left */}
              <div className="pointer-events-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-xl border border-slate-200/80 dark:border-slate-800 text-left transition-transform hover:-translate-y-1">
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                  50+
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  Practical Courses
                </div>
              </div>

              {/* Spacer on Desktop to keep badges around edges */}
              <div className="hidden lg:block pointer-events-none" />
              <div className="hidden lg:block pointer-events-none" />

              {/* Badge 2: Top-Right */}
              <div className="pointer-events-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-xl border border-slate-200/80 dark:border-slate-800 text-left transition-transform hover:-translate-y-1">
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                  1000+
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  Active Learners
                </div>
              </div>
            </div>

            {/* 3 Central Photo Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end pt-4 sm:pt-10">
              {/* Left Photo: Classroom */}
              <div className="md:col-span-4 relative group">
                <div className="h-64 sm:h-80 md:h-96 rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                  <img
                    src="/images/classroom.jpg"
                    alt="Students in classroom"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-semibold uppercase tracking-wider bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full">
                      Collegiate Labs
                    </span>
                  </div>
                </div>
              </div>

              {/* Center Photo: Hero Student with Warm Sunset Gradient Backdrop */}
              <div className="md:col-span-4 relative group -mt-4 md:-mt-8 z-10">
                <div className="h-80 sm:h-96 md:h-[440px] rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white dark:ring-slate-800 relative bg-gradient-to-b from-[#FF6E40] via-[#FF3868] to-[#D81E73] flex flex-col justify-end">
                  {/* Student portrait over sunset gradient */}
                  <img
                    src="/images/hero-student.jpg"
                    alt="Mastering real-world AI and data science"
                    className="w-full h-full object-cover object-top mix-blend-luminosity opacity-90 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#B81658]/90 via-[#FF3868]/30 to-transparent pointer-events-none" />

                  {/* Overlay text / badge */}
                  <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/25 backdrop-blur-md text-xs font-bold text-white shadow-sm">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Job-Ready AI Pioneer</span>
                    </div>
                    <p className="text-sm font-semibold text-white/95">
                      Expert-Mentored & Portfolio-Driven
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Photo: Collaboration */}
              <div className="md:col-span-4 relative group">
                <div className="h-64 sm:h-80 md:h-96 rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                  <img
                    src="/images/collaboration.jpg"
                    alt="Students collaborating"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-semibold uppercase tracking-wider bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full">
                      Real Collaboration
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom 2 Badges */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 lg:mt-0 lg:absolute lg:inset-x-0 lg:-bottom-8 z-20 pointer-events-none">
              {/* Badge 3: Bottom-Left */}
              <div className="pointer-events-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-xl border border-slate-200/80 dark:border-slate-800 text-left transition-transform hover:-translate-y-1">
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                  98%
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  Happy Students
                </div>
              </div>

              <div className="hidden lg:block pointer-events-none" />
              <div className="hidden lg:block pointer-events-none" />

              {/* Badge 4: Bottom-Right */}
              <div className="pointer-events-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-xl border border-slate-200/80 dark:border-slate-800 text-left transition-transform hover:-translate-y-1">
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                  120+
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  Real-World Projects
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: EMPOWERING NEXT GENERATION (As seen in Mockup Thumbnail 3) */}
      <section id="about" className="py-20 lg:py-28 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Image Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 aspect-[4/3] sm:aspect-square">
                <img
                  src="/images/workshop.jpg"
                  alt="Student AI Workshop"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0B0F19]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <span className="px-3 py-1 rounded-full bg-[#FF5A36] text-xs font-bold uppercase tracking-wider">
                    Hands-On Mastery
                  </span>
                  <h3 className="text-xl font-bold">Bridging Theory & Production Code</h3>
                  <p className="text-xs text-slate-300">
                    From university algorithms to enterprise machine learning systems.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Mission & Stats */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-xs font-bold uppercase tracking-wider text-[#FF3B69]">
                <span>The Skillab Foundation</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-[1.15]">
                Empowering Next Generation of AI & Data Pioneers
              </h2>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                Academic textbooks alone aren't enough to secure modern AI, data science, and cloud roles. Skillab continuously calculates your personal skill gaps, curates top-tier university curricula, and guides you through verified portfolio projects designed to impress technical hiring managers.
              </p>

              {/* 4 Feature Pillars */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <div className="w-9 h-9 rounded-xl bg-orange-100 dark:bg-orange-950/60 text-[#FF5A36] flex items-center justify-center mb-3">
                    <Database className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Data & ML Stacks</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Python, SQL, PyTorch, Pandas, Scikit-Learn</p>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <div className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-[#FF2D6D] flex items-center justify-center mb-3">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">LLMs & Generative AI</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">RAG systems, embeddings, prompt engineering</p>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Algorithmic Scoring</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Real-time match percentages against industry roles</p>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                    <Award className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Portfolio Verified</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Hands-on GitHub capstones ready for interviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: COURSE CATALOG - As seen in Mockup Thumbnail 4 */}
      <section id="courses" className="py-20 lg:py-28 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF5A36]">
              Curated Curriculum
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              Explore Practical AI & Data Courses
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              Hand-picked, high-impact courses structured specifically for collegiate engineers to master practical skills.
            </p>

            {/* Filter Tabs */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
              {[
                { id: 'all', label: 'All Courses' },
                { id: 'data', label: 'Data Science' },
                { id: 'ml', label: 'Machine Learning' },
                { id: 'ai', label: 'AI Engineering' },
                { id: 'cloud', label: 'Cloud & MLOps' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCourseCategory(tab.id as any)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    activeCourseCategory === tab.id
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-400'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((c) => (
              <div
                key={c.id}
                className="group relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800/90 overflow-hidden shadow-sm hover:shadow-2xl hover:border-rose-400/80 dark:hover:border-rose-500/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail */}
                  <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={c.image}
                      alt={c.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#FF5A36] text-white shadow-sm">
                        {c.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-slate-800 dark:text-slate-200 shadow-sm flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{c.rating}</span>
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#FF3B69] uppercase tracking-wider text-[11px]">
                        {c.categoryLabel}
                      </span>
                      <span>{c.level}</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-950 dark:text-white group-hover:text-[#FF3B69] transition-colors leading-snug">
                      {c.title}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {c.description}
                    </p>

                    <div className="pt-2 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/80">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{c.hours}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                        <span>{c.lessons}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        <span>{c.students}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0">
                  <Link
                    to="/courses"
                    className="w-full py-2.5 px-4 rounded-full font-semibold text-xs text-center inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 group-hover:bg-gradient-to-r group-hover:from-[#FF5E3A] group-hover:to-[#E02476] group-hover:text-white transition-all shadow-sm"
                  >
                    <span>View Course Syllabus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm transition-all"
            >
              <span>Explore All 50+ Practical Courses</span>
              <ArrowRight className="w-4 h-4 text-[#FF5A36]" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: 4-STEP HOW IT WORKS */}
      <section id="features" className="py-20 lg:py-28 bg-[#F5F5F4]/60 dark:bg-[#0E131F]/50 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF5A36]">
              Structured Guidance
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              How Skillab Directs Your Engineering Journey
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              Transform academic confusion into a clear, measurable, and job-aligned technical roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Create Student Profile',
                desc: 'Register with your college, department, and current semester in under 60 seconds.'
              },
              {
                step: '02',
                title: 'Assess Core Skills',
                desc: 'Take interactive skill quizzes evaluating programming, database, and logic readiness.'
              },
              {
                step: '03',
                title: 'Skill Gap Matrix',
                desc: 'Receive side-by-side gap analysis comparing your current skills with industry standards.'
              },
              {
                step: '04',
                title: 'Career & Course Match',
                desc: 'Follow curated 4-phase roadmaps, build real capstones, and land dream tech offers.'
              }
            ].map((st, i) => (
              <div
                key={i}
                className="relative p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 transition-transform hover:-translate-y-1"
              >
                <div className="text-3xl font-black text-rose-500/20 dark:text-rose-400/20 font-mono">
                  {st.step}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{st.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: LIVE DEMO SPOTLIGHT (RAHUL'S REAL DASHBOARD SNAPSHOT) */}
      <section className="py-20 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-rose-500/10 via-orange-500/10 to-transparent blur-2xl rounded-full pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 dark:border-slate-800 pb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A36]">
                  Live Platform Demonstration
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white mt-1">
                  Test the Experience as Rahul Sharma
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  5th Semester • Computer Science • Pre-loaded with verified skills & gap analysis
                </p>
              </div>

              <button
                onClick={handleDemo}
                className="px-6 py-3 rounded-full font-bold text-sm text-white bg-gradient-to-r from-[#FF5E3A] via-[#FF3B69] to-[#E02476] shadow-lg shadow-rose-500/25 hover:scale-105 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                <span>Launch Interactive Demo</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              <div className="p-4 rounded-2xl bg-[#FAFAF9] dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Top Alignment</span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">Data Scientist</h4>
                <div className="mt-2 text-xl font-extrabold text-[#FF3B69]">82% Match</div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAFAF9] dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Primary Skill Gap</span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">Statistics & PyTorch</h4>
                <div className="mt-2 text-xs font-semibold text-amber-600 dark:text-amber-400">Next Priority Phase</div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAFAF9] dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Curated Pathway</span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">3 Target Courses</h4>
                <div className="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">Coursera + edX Mapped</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQ ACCORDION */}
      <section id="faq" className="py-20 lg:py-24 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF5A36]">
              Clear Answers
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 dark:text-white text-base hover:text-[#FF3B69] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                        isOpen ? 'rotate-180 text-[#FF3B69]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: HIGH CONVERSION BOTTOM CTA BANNER */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden p-8 sm:p-14 text-center bg-gradient-to-r from-[#FF5E3A] via-[#FF3B69] to-[#8B5CF6] text-white shadow-2xl space-y-6">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/15 rounded-full blur-2xl pointer-events-none" />

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Ready to Master Real-World Tech & AI?
            </h2>

            <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
              Join over 1,000+ collegiate students leveling up their skills, bridging critical gaps, and launching standout careers.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-4 rounded-full font-bold bg-white text-slate-900 hover:bg-slate-100 shadow-xl hover:scale-105 transition-all text-sm sm:text-base"
              >
                Create Free Account
              </Link>
              <button
                onClick={handleDemo}
                className="w-full sm:w-auto px-7 py-4 rounded-full font-semibold border-2 border-white/60 text-white hover:bg-white/10 transition-all text-sm sm:text-base"
              >
                Launch Demo Experience
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};