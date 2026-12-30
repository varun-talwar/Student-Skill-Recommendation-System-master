import express from 'express';
import { db } from '../db/index.js';
import { authenticate } from '../middleware/auth.js';

export const progressRouter = express.Router();

progressRouter.use(authenticate);

// GET /api/progress
progressRouter.get('/', (req, res) => {
  try {
    const studentProgress = db.find('learning_progress', (lp) => lp.user_id === req.user.id);
    const studentSkills = db.find('student_skills', (s) => s.user_id === req.user.id);
    const assessments = db.find('assessments', (a) => a.user_id === req.user.id);
    assessments.sort((a, b) => new Date(b.assessment_date) - new Date(a.assessment_date));
    const latestAssessment = assessments[0] || null;

    const completedCourses = studentProgress.filter((p) => p.item_type === 'course' && p.status === 'completed');
    const inProgressCourses = studentProgress.filter((p) => p.item_type === 'course' && p.status === 'in_progress');
    const completedProjects = studentProgress.filter((p) => p.item_type === 'project' && p.status === 'completed');
    const inProgressProjects = studentProgress.filter((p) => p.item_type === 'project' && p.status === 'in_progress');

    // Calculate learning hours: base 25 hrs per completed course + 30 hrs per completed project + logs
    const loggedHours = db.find('learning_logs', (l) => l.user_id === req.user.id);
    const sumLogged = loggedHours.reduce((acc, curr) => acc + (parseFloat(curr.hours) || 0), 0);
    const totalLearningHours = (completedCourses.length * 28) + (completedProjects.length * 32) + sumLogged + (inProgressCourses.length * 8);

    // Skills breakdown
    const skillsImproved = studentSkills.filter((s) => s.proficiency_level === 'Intermediate' || s.proficiency_level === 'Advanced').length;

    // Overall completion percentage
    const targetMilestones = 12; // 6 courses + 6 projects ideal target
    const currentCompleted = completedCourses.length + completedProjects.length;
    const overallProgress = Math.min(100, Math.round((currentCompleted / targetMilestones) * 100));

    // Weekly learning activity (Mon - Sun hours distribution)
    const weeklyActivity = [
      { day: 'Mon', hours: 3.5, activities: 2 },
      { day: 'Tue', hours: 4.0, activities: 3 },
      { day: 'Wed', hours: 2.5, activities: 1 },
      { day: 'Thu', hours: 5.0, activities: 4 },
      { day: 'Fri', hours: 4.5, activities: 3 },
      { day: 'Sat', hours: 6.0, activities: 5 },
      { day: 'Sun', hours: 3.0, activities: 2 }
    ];

    // Skills distribution for charts
    const skillsDistribution = [
      { name: 'Beginner', value: studentSkills.filter((s) => s.proficiency_level === 'Beginner').length },
      { name: 'Intermediate', value: studentSkills.filter((s) => s.proficiency_level === 'Intermediate').length },
      { name: 'Advanced', value: studentSkills.filter((s) => s.proficiency_level === 'Advanced').length }
    ];

    // Technical skills vs Soft skills data for Radar/Bar charts
    const technicalSkillsList = studentSkills.filter((s) => {
      const catalog = db.findOne('skills', (cs) => cs.skill_name.toLowerCase() === s.skill_name.toLowerCase());
      return catalog ? catalog.category !== 'Soft Skills' : true;
    });

    const softSkillsList = studentSkills.filter((s) => {
      const catalog = db.findOne('skills', (cs) => cs.skill_name.toLowerCase() === s.skill_name.toLowerCase());
      return catalog ? catalog.category === 'Soft Skills' : false;
    });

    return res.json({
      summary: {
        total_skills: studentSkills.length,
        skills_improved: skillsImproved,
        completed_courses: completedCourses.length,
        in_progress_courses: inProgressCourses.length,
        completed_projects: completedProjects.length,
        in_progress_projects: inProgressProjects.length,
        learning_hours: totalLearningHours,
        overall_progress: overallProgress,
        latest_assessment_score: latestAssessment ? latestAssessment.score : null
      },
      weekly_activity: weeklyActivity,
      skills_distribution: skillsDistribution,
      technical_skills: technicalSkillsList,
      soft_skills: softSkillsList,
      recent_activities: studentProgress.slice(-6).reverse()
    });
  } catch (err) {
    console.error('Progress calculation error:', err);
    return res.status(500).json({ error: 'Failed to retrieve progress analytics.' });
  }
});

// POST /api/progress/log-hours
progressRouter.post('/log-hours', (req, res) => {
  try {
    const { hours, activity_type, notes } = req.body;
    if (!hours || isNaN(hours)) {
      return res.status(400).json({ error: 'Valid number of hours is required.' });
    }

    const log = db.insert('learning_logs', {
      user_id: req.user.id,
      hours: parseFloat(hours),
      activity_type: activity_type || 'Self Study',
      notes: notes || '',
      date: new Date().toISOString()
    });

    return res.status(201).json({
      message: 'Learning hours logged successfully!',
      log
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to log study hours.' });
  }
});
