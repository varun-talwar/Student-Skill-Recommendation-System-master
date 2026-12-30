import express from 'express';
import { db } from '../db/index.js';
import { authenticate } from '../middleware/auth.js';
import { RecommendationEngine } from '../recommendation/engine.js';
import { CAREER_PROFILES } from '../db/seed.js';

export const recommendationRouter = express.Router();

recommendationRouter.use(authenticate);

// GET /api/recommendations
recommendationRouter.get('/', (req, res) => {
  try {
    const refresh = req.query.refresh === 'true';

    let existing = null;
    if (!refresh) {
      existing = db.findOne('recommendations', (r) => r.user_id === req.user.id);
    }

    if (existing && existing.recommendation_data) {
      return res.json({
        cached: true,
        data: existing.recommendation_data
      });
    }

    // Generate fresh
    const profile = db.findOne('student_profiles', (p) => p.user_id === req.user.id);
    const studentSkills = db.find('student_skills', (s) => s.user_id === req.user.id);
    const assessments = db.find('assessments', (a) => a.user_id === req.user.id);
    assessments.sort((a, b) => new Date(b.assessment_date) - new Date(a.assessment_date));
    const latestAssessment = assessments[0] || null;

    const freshRecommendations = RecommendationEngine.analyze(profile, studentSkills, latestAssessment);

    // Save
    db.deleteMany('recommendations', (r) => r.user_id === req.user.id);
    db.insert('recommendations', {
      user_id: req.user.id,
      recommendation_type: 'comprehensive',
      recommendation_data: freshRecommendations
    });

    return res.json({
      cached: false,
      data: freshRecommendations
    });
  } catch (err) {
    console.error('Error generating recommendations:', err);
    return res.status(500).json({ error: 'Failed to generate recommendations.' });
  }
});

// GET /api/recommendations/career/:careerId
recommendationRouter.get('/career/:careerId', (req, res) => {
  try {
    const { careerId } = req.params;
    const career = CAREER_PROFILES.find((c) => c.id === careerId);
    if (!career) {
      return res.status(404).json({ error: 'Career profile not found.' });
    }

    const studentSkills = db.find('student_skills', (s) => s.user_id === req.user.id);
    const skillMap = new Map();
    studentSkills.forEach((s) => skillMap.set(s.skill_name.toLowerCase(), s.proficiency_level));

    const allRequired = [...career.required_skills, ...career.required_soft_skills];
    const comparison = allRequired.map((reqSkill) => {
      const currentLevel = skillMap.get(reqSkill.toLowerCase()) || 'Not Learned';
      return {
        skill_name: reqSkill,
        current_level: currentLevel,
        target_level: currentLevel === 'Advanced' ? 'Advanced' : 'Intermediate/Advanced',
        status: currentLevel === 'Not Learned' ? 'Missing' : 'Acquired'
      };
    });

    return res.json({
      career,
      comparison
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load career details.' });
  }
});

// GET /api/recommendations/gap-analysis
recommendationRouter.get('/gap-analysis', (req, res) => {
  try {
    const profile = db.findOne('student_profiles', (p) => p.user_id === req.user.id);
    const studentSkills = db.find('student_skills', (s) => s.user_id === req.user.id);
    const targetRole = req.query.role || profile?.career_goals?.[0] || 'Data Scientist';

    const career = CAREER_PROFILES.find(
      (c) => c.title.toLowerCase() === targetRole.toLowerCase() || c.id === targetRole
    ) || CAREER_PROFILES[0];

    const skillMap = new Map();
    studentSkills.forEach((s) => skillMap.set(s.skill_name.toLowerCase(), s.proficiency_level));

    const matrix = career.required_skills.map((skill) => {
      const current = skillMap.get(skill.toLowerCase()) || 'Not Learned';
      let target = 'Advanced';
      if (current === 'Not Learned') target = 'Intermediate';

      return {
        required_skill: skill,
        current_level: current,
        target_level: target,
        gap_severity: current === 'Not Learned' ? 'High' : current === 'Beginner' ? 'Medium' : 'Low'
      };
    });

    return res.json({
      target_role: career.title,
      category: career.category,
      available_roles: CAREER_PROFILES.map((c) => c.title),
      gap_matrix: matrix
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to perform gap analysis.' });
  }
});
