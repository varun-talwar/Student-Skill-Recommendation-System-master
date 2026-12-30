import express from 'express';
import { db } from '../db/index.js';
import { authenticate } from '../middleware/auth.js';
import { ASSESSMENT_QUESTIONS } from '../db/seed.js';
import { RecommendationEngine } from '../recommendation/engine.js';

export const assessmentRouter = express.Router();

assessmentRouter.use(authenticate);

// GET /api/assessment/questions
assessmentRouter.get('/questions', (req, res) => {
  // Strip out correct_option so students cannot inspect client responses to cheat
  const sanitized = ASSESSMENT_QUESTIONS.map((q) => ({
    id: q.id,
    category: q.category,
    skill_tested: q.skill_tested,
    question: q.question,
    options: q.options
  }));

  return res.json({
    total: sanitized.length,
    questions: sanitized
  });
});

// POST /api/assessment/submit
assessmentRouter.post('/submit', (req, res) => {
  try {
    const { answers } = req.body; // e.g. { q1: 1, q2: 1, ... }
    if (!answers || typeof answers !== 'object') {
      return res.status(400).json({ error: 'Answers object is required.' });
    }

    let correctCount = 0;
    const categoryTotals = {};
    const categoryCorrect = {};
    const strongSkillsSet = new Set();
    const weakSkillsSet = new Set();
    const reviewDetails = [];

    ASSESSMENT_QUESTIONS.forEach((q) => {
      const selected = answers[q.id];
      const isCorrect = selected !== undefined && parseInt(selected) === q.correct_option;

      if (!categoryTotals[q.category]) {
        categoryTotals[q.category] = 0;
        categoryCorrect[q.category] = 0;
      }
      categoryTotals[q.category] += 1;

      if (isCorrect) {
        correctCount += 1;
        categoryCorrect[q.category] += 1;
        strongSkillsSet.add(q.skill_tested);
      } else {
        weakSkillsSet.add(q.skill_tested);
      }

      reviewDetails.push({
        id: q.id,
        question: q.question,
        category: q.category,
        skill_tested: q.skill_tested,
        selected_option: selected !== undefined ? parseInt(selected) : null,
        correct_option: q.correct_option,
        is_correct: isCorrect,
        explanation: q.explanation
      });
    });

    const totalQuestions = ASSESSMENT_QUESTIONS.length;
    const overallScore = Math.round((correctCount / totalQuestions) * 100);

    const categoryScores = {};
    Object.keys(categoryTotals).forEach((cat) => {
      categoryScores[cat] = Math.round((categoryCorrect[cat] / categoryTotals[cat]) * 100);
    });

    const strongSkills = Array.from(strongSkillsSet);
    const weakSkills = Array.from(weakSkillsSet);

    // Recommended skills are weak skills plus core technical skills needed for progression
    const recommendedSkills = weakSkills.length > 0 ? weakSkills : ['Advanced Data Structures', 'Cloud Architecture'];

    const assessmentRecord = db.insert('assessments', {
      user_id: req.user.id,
      score: overallScore,
      total_questions: totalQuestions,
      correct_answers: correctCount,
      category_scores: categoryScores,
      strong_skills: strongSkills,
      weak_skills: weakSkills,
      recommended_skills: recommendedSkills,
      assessment_date: new Date().toISOString()
    });

    // Automatically recalculate recommendations for the student
    const profile = db.findOne('student_profiles', (p) => p.user_id === req.user.id);
    const studentSkills = db.find('student_skills', (s) => s.user_id === req.user.id);
    const freshRecommendations = RecommendationEngine.analyze(profile, studentSkills, assessmentRecord);

    // Persist recommendations
    db.deleteMany('recommendations', (r) => r.user_id === req.user.id);
    db.insert('recommendations', {
      user_id: req.user.id,
      recommendation_type: 'comprehensive',
      recommendation_data: freshRecommendations
    });

    return res.status(201).json({
      message: 'Assessment evaluated successfully!',
      assessment: {
        id: assessmentRecord.id,
        score: overallScore,
        correct_answers: correctCount,
        total_questions: totalQuestions,
        category_scores: categoryScores,
        strong_skills: strongSkills,
        weak_skills: weakSkills,
        recommended_skills: recommendedSkills,
        review_details: reviewDetails,
        assessment_date: assessmentRecord.assessment_date
      },
      updated_recommendations: freshRecommendations
    });
  } catch (err) {
    console.error('Error submitting assessment:', err);
    return res.status(500).json({ error: 'Failed to evaluate assessment submission.' });
  }
});

// GET /api/assessment/latest
assessmentRouter.get('/latest', (req, res) => {
  try {
    const list = db.find('assessments', (a) => a.user_id === req.user.id);
    if (list.length === 0) {
      return res.json({ assessment: null });
    }
    // Return most recent
    list.sort((a, b) => new Date(b.assessment_date) - new Date(a.assessment_date));
    return res.json({ assessment: list[0] });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to retrieve assessment data.' });
  }
});

// GET /api/assessment/history
assessmentRouter.get('/history', (req, res) => {
  try {
    const list = db.find('assessments', (a) => a.user_id === req.user.id);
    list.sort((a, b) => new Date(b.assessment_date) - new Date(a.assessment_date));
    return res.json({ assessments: list });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to fetch assessment history.' });
  }
});
