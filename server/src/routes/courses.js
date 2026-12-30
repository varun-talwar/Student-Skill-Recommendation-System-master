import express from 'express';
import jwt from 'jsonwebtoken';
import { db } from '../db/index.js';
import { CONFIG } from '../config.js';
import { authenticate } from '../middleware/auth.js';

export const coursesRouter = express.Router();

// Optional auth helper to decode token if present without rejecting unauthenticated guests
function optionalAuthenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, CONFIG.JWT_SECRET);
      const user = db.findOne('users', (u) => u.id === decoded.id);
      if (user) {
        req.user = { id: user.id, email: user.email, full_name: user.full_name };
      }
    } catch (e) {}
  }
  next();
}

// GET /api/courses (accessible with or without login)
coursesRouter.get('/', optionalAuthenticate, (req, res) => {
  try {
    const { skill, platform, difficulty, search } = req.query;
    let list = db.find('courses');

    if (skill && skill !== 'undefined' && skill !== 'null') {
      list = list.filter((c) => c.skill_name && c.skill_name.toLowerCase() === skill.toLowerCase());
    }
    if (platform && platform !== 'All' && platform !== 'undefined' && platform !== 'null') {
      list = list.filter((c) => c.platform && c.platform.toLowerCase() === platform.toLowerCase());
    }
    if (difficulty && difficulty !== 'All' && difficulty !== 'undefined' && difficulty !== 'null') {
      list = list.filter((c) => c.difficulty && c.difficulty.toLowerCase() === difficulty.toLowerCase());
    }
    if (search && search !== 'undefined' && search !== 'null') {
      const q = search.toLowerCase().trim();
      if (q) {
        list = list.filter((c) =>
          (c.course_name && c.course_name.toLowerCase().includes(q)) ||
          (c.description && c.description.toLowerCase().includes(q)) ||
          (c.skill_name && c.skill_name.toLowerCase().includes(q))
        );
      }
    }

    // Attach student enrollment/completion status if logged in
    const studentProgress = req.user
      ? db.find('learning_progress', (lp) => lp.user_id === req.user.id && lp.item_type === 'course')
      : [];
    const progressMap = new Map();
    studentProgress.forEach((p) => progressMap.set(p.item_title.toLowerCase(), p));

    const enriched = list.map((c) => {
      const prog = progressMap.get(c.course_name.toLowerCase());
      return {
        ...c,
        is_saved: !!prog,
        status: prog ? prog.status : 'not_started',
        progress_percentage: prog ? prog.progress_percentage : 0
      };
    });

    return res.json({ courses: enriched });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to retrieve courses.' });
  }
});

// POST /api/courses/save
coursesRouter.post('/save', authenticate, (req, res) => {
  try {
    const { course_id, course_name, status = 'in_progress', progress_percentage = 20 } = req.body;
    if (!course_name) {
      return res.status(400).json({ error: 'Course name is required.' });
    }

    const existing = db.findOne(
      'learning_progress',
      (lp) => lp.user_id === req.user.id && lp.item_type === 'course' && lp.item_title.toLowerCase() === course_name.toLowerCase()
    );

    let record;
    if (existing) {
      record = db.update('learning_progress', (lp) => lp.id === existing.id, {
        status,
        progress_percentage
      });
    } else {
      record = db.insert('learning_progress', {
        user_id: req.user.id,
        item_type: 'course',
        item_id: course_id || `cour_${Date.now()}`,
        item_title: course_name,
        status,
        progress_percentage
      });
    }

    return res.json({
      message: 'Course saved to your learning roadmap!',
      progress: record
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to save course.' });
  }
});

// POST /api/courses/toggle-complete
coursesRouter.post('/toggle-complete', authenticate, (req, res) => {
  try {
    const { course_name } = req.body;
    const existing = db.findOne(
      'learning_progress',
      (lp) => lp.user_id === req.user.id && lp.item_type === 'course' && lp.item_title.toLowerCase() === course_name.toLowerCase()
    );

    let record;
    if (existing) {
      const newStatus = existing.status === 'completed' ? 'in_progress' : 'completed';
      const newPct = newStatus === 'completed' ? 100 : 50;
      record = db.update('learning_progress', (lp) => lp.id === existing.id, {
        status: newStatus,
        progress_percentage: newPct,
        completed_at: newStatus === 'completed' ? new Date().toISOString() : null
      });
    } else {
      record = db.insert('learning_progress', {
        user_id: req.user.id,
        item_type: 'course',
        item_id: `cour_${Date.now()}`,
        item_title: course_name,
        status: 'completed',
        progress_percentage: 100,
        completed_at: new Date().toISOString()
      });
    }

    return res.json({
      message: record.status === 'completed' ? 'Course marked as completed! Great milestone.' : 'Course marked as in-progress.',
      progress: record
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to update course completion status.' });
  }
});
