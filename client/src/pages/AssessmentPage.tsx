import React, { useState, useEffect } from 'react';
import {
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Award,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { api } from '../services/api';
import { AssessmentQuestion, AssessmentResult, AssessmentReview } from '../types';
import { Link } from 'react-router-dom';

export const AssessmentPage: React.FC = () => {
  const [questions, setQuestions] = useState<AssessmentQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [reviewDetails, setReviewDetails] = useState<AssessmentReview[]>([]);
  const [activeView, setActiveView] = useState<'quiz' | 'result'>('quiz');

  // Load questions or check for existing latest assessment
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        const [qRes, latestRes] = await Promise.all([
          api.assessment.getQuestions(),
          api.assessment.getLatest()
        ]);
        setQuestions(qRes.questions);
        if (latestRes.assessment) {
          setResult(latestRes.assessment);
          if (latestRes.assessment.review_details) {
            setReviewDetails(latestRes.assessment.review_details);
          }
          setActiveView('result');
        }
      } catch (err) {
        console.error('Failed to load assessment questions:', err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await api.assessment.submit(selectedAnswers);
      setResult(res.assessment);
      if (res.assessment.review_details) {
        setReviewDetails(res.assessment.review_details);
      }
      setActiveView('result');
    } catch (err) {
      console.error('Error submitting assessment:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setActiveView('quiz');
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-500 font-medium">Preparing diagnostic quiz questions...</p>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const progressPercent = questions.length > 0 ? Math.round(((currentIndex + 1) / questions.length) * 100) : 0;
  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <ClipboardCheck className="w-6 h-6 text-indigo-600" />
            <span>Interactive Skill Assessment</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Diagnostic evaluation covering Programming Knowledge, Data Structures, Problem Solving, and Communication.
          </p>
        </div>

        {activeView === 'result' && (
          <button
            onClick={handleRetake}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Assessment</span>
          </button>
        )}
      </div>

      {/* QUIZ VIEW */}
      {activeView === 'quiz' && currentQ && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
          {/* Quiz Progress Bar */}
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-indigo-600 dark:text-indigo-400">
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span className="text-slate-500">
                {answeredCount} answered ({progressPercent}% completed)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Question Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                {currentQ.category}
              </span>
              <span className="text-xs text-slate-400">• Tested Competency: {currentQ.skill_tested}</span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed">
              {currentQ.question}
            </h2>

            {/* Multiple Choice Options */}
            <div className="space-y-3 pt-2">
              {currentQ.options.map((option, optIdx) => {
                const isSelected = selectedAnswers[currentQ.id] === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelectOption(currentQ.id, optIdx)}
                    className={`w-full p-4 rounded-xl border text-left flex items-start gap-3.5 transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'border border-slate-300 dark:border-slate-700 text-slate-500'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </div>
                    <span className="text-sm font-medium leading-relaxed">{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quiz Action Footer */}
          <div className="p-6 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentIndex === questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-600/30 active:scale-95 transition disabled:opacity-50"
              >
                <span>{submitting ? 'Evaluating...' : 'Submit Assessment'}</span>
                <Sparkles className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/20 active:scale-95 transition"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* RESULT VIEW */}
      {activeView === 'result' && result && (
        <div className="space-y-6">
          {/* Big Score Card */}
          <div className="p-8 rounded-2xl bg-gradient-to-tr from-indigo-900 via-indigo-800 to-purple-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold">
                <Award className="w-3.5 h-3.5 text-amber-300" />
                <span>Assessment Performance Evaluated</span>
              </div>
              <h2 className="text-3xl font-black">Overall Score: {result.score}%</h2>
              <p className="text-indigo-200 text-xs sm:text-sm max-w-lg">
                You correctly answered {result.correct_answers} out of {result.total_questions} questions.
                Your recommendation profile has been updated to reflect your verified competencies.
              </p>
            </div>

            <div className="flex-shrink-0 w-32 h-32 rounded-full border-4 border-indigo-400/40 flex flex-col items-center justify-center bg-indigo-950/60 shadow-inner">
              <span className="text-3xl font-extrabold text-white">{result.score}%</span>
              <span className="text-[10px] text-indigo-300 font-semibold uppercase tracking-wider">
                {result.score >= 80 ? 'Proficient' : result.score >= 60 ? 'Competent' : 'Developing'}
              </span>
            </div>
          </div>

          {/* Breakdown: Strong vs Weak Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strong Skills */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <h3 className="font-bold text-slate-900 dark:text-white text-base">Demonstrated Strong Skills</h3>
              </div>
              <p className="text-xs text-slate-500">
                You demonstrated solid technical proficiency and accurate reasoning in these areas:
              </p>
              <div className="flex flex-wrap gap-2">
                {result.strong_skills && result.strong_skills.length > 0 ? (
                  result.strong_skills.map((s, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold text-xs border border-emerald-200 dark:border-emerald-800">
                      ✓ {s}
                    </span>
                  ))
                ) : (
                  <p className="text-xs text-slate-400">Keep practicing to build your core strengths.</p>
                )}
              </div>
            </div>

            {/* Weak Skills / Areas to Improve */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                <h3 className="font-bold text-slate-900 dark:text-white text-base">Suggested Improvement Areas</h3>
              </div>
              <p className="text-xs text-slate-500">
                Prioritize these technical concepts in your upcoming learning roadmap:
              </p>
              <div className="flex flex-wrap gap-2">
                {result.weak_skills && result.weak_skills.length > 0 ? (
                  result.weak_skills.map((w, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-semibold text-xs border border-amber-200 dark:border-amber-800">
                      ⚡ {w}
                    </span>
                  ))
                ) : (
                  <p className="text-xs text-emerald-600 font-semibold">Perfect score across all evaluated areas!</p>
                )}
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Next Step: Inspect Your Career Gaps</h4>
              <p className="text-xs text-slate-500">See how your assessment answers influence your job match percentages.</p>
            </div>
            <Link
              to="/gap-analysis"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow transition"
            >
              <span>View Skill Gap Matrix</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
