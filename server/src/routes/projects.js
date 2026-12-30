import express from 'express';
import { db } from '../db/index.js';
import { authenticate } from '../middleware/auth.js';

export const projectsRouter = express.Router();

projectsRouter.use(authenticate);

// GET /api/projects
projectsRouter.get('/', (req, res) => {
  try {
    const { difficulty, skill, search } = req.query;
    let list = db.find('projects');

    if (difficulty) {
      list = list.filter((p) => p.difficulty.toLowerCase() === difficulty.toLowerCase());
    }
    if (skill) {
      list = list.filter((p) =>
        p.required_skills.some((s) => s.toLowerCase() === skill.toLowerCase())
      );
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) =>
        p.project_name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    const studentProgress = db.find('learning_progress', (lp) => lp.user_id === req.user.id && lp.item_type === 'project');
    const progressMap = new Map();
    studentProgress.forEach((p) => progressMap.set(p.item_title.toLowerCase(), p));

    const enriched = list.map((p) => {
      const prog = progressMap.get(p.project_name.toLowerCase());
      return {
        ...p,
        is_saved: !!prog,
        status: prog ? prog.status : 'not_started',
        progress_percentage: prog ? prog.progress_percentage : 0
      };
    });

    return res.json({ projects: enriched });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to retrieve projects.' });
  }
});

// POST /api/projects/save
projectsRouter.post('/save', (req, res) => {
  try {
    const { project_id, project_name, status = 'in_progress', progress_percentage = 25 } = req.body;
    if (!project_name) {
      return res.status(400).json({ error: 'Project name is required.' });
    }

    const existing = db.findOne(
      'learning_progress',
      (lp) => lp.user_id === req.user.id && lp.item_type === 'project' && lp.item_title.toLowerCase() === project_name.toLowerCase()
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
        item_type: 'project',
        item_id: project_id || `proj_${Date.now()}`,
        item_title: project_name,
        status,
        progress_percentage
      });
    }

    return res.json({
      message: 'Project pinned to your active workspace!',
      progress: record
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to save project.' });
  }
});

// POST /api/projects/toggle-complete
projectsRouter.post('/toggle-complete', (req, res) => {
  try {
    const { project_name } = req.body;
    const existing = db.findOne(
      'learning_progress',
      (lp) => lp.user_id === req.user.id && lp.item_type === 'project' && lp.item_title.toLowerCase() === project_name.toLowerCase()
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
        item_type: 'project',
        item_id: `proj_${Date.now()}`,
        item_title: project_name,
        status: 'completed',
        progress_percentage: 100,
        completed_at: new Date().toISOString()
      });
    }

    return res.json({
      message: record.status === 'completed' ? 'Project marked as built and completed!' : 'Project marked as in development.',
      progress: record
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to toggle project completion.' });
  }
});
