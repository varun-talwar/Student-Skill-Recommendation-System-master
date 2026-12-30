import express from 'express';
import { db } from '../db/index.js';
import { authenticate } from '../middleware/auth.js';

export const profileRouter = express.Router();

profileRouter.use(authenticate);

// GET /api/profile
profileRouter.get('/', (req, res) => {
  try {
    const user = db.findOne('users', (u) => u.id === req.user.id);
    let profile = db.findOne('student_profiles', (p) => p.user_id === req.user.id);

    if (!profile) {
      profile = db.insert('student_profiles', {
        user_id: req.user.id,
        college_name: '',
        department: '',
        semester: '1st Semester',
        degree: 'B.Tech',
        branch: '',
        cgpa: 0,
        graduation_year: new Date().getFullYear() + 2,
        location: '',
        phone: '',
        academic_strengths: '',
        areas_improvement: '',
        interests: [],
        career_goals: []
      });
    }

    const studentSkills = db.find('student_skills', (s) => s.user_id === req.user.id);
    const catalogSkills = db.find('skills');

    return res.json({
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email
      },
      profile,
      skills: studentSkills,
      catalog_skills: catalogSkills
    });
  } catch (err) {
    console.error('Error fetching profile:', err);
    return res.status(500).json({ error: 'Failed to fetch student profile.' });
  }
});

// PUT /api/profile
profileRouter.put('/', (req, res) => {
  try {
    const {
      full_name,
      college_name,
      department,
      semester,
      degree,
      branch,
      cgpa,
      graduation_year,
      location,
      phone,
      academic_strengths,
      areas_improvement,
      interests,
      career_goals
    } = req.body;

    // Update user full name if changed
    if (full_name) {
      db.update('users', (u) => u.id === req.user.id, { full_name });
    }

    let profile = db.findOne('student_profiles', (p) => p.user_id === req.user.id);
    const updates = {
      college_name: college_name !== undefined ? college_name : profile?.college_name,
      department: department !== undefined ? department : profile?.department,
      semester: semester !== undefined ? semester : profile?.semester,
      degree: degree !== undefined ? degree : profile?.degree,
      branch: branch !== undefined ? branch : profile?.branch,
      cgpa: cgpa !== undefined ? parseFloat(cgpa) || 0 : profile?.cgpa,
      graduation_year: graduation_year !== undefined ? parseInt(graduation_year) || 2027 : profile?.graduation_year,
      location: location !== undefined ? location : profile?.location,
      phone: phone !== undefined ? phone : profile?.phone,
      academic_strengths: academic_strengths !== undefined ? academic_strengths : profile?.academic_strengths,
      areas_improvement: areas_improvement !== undefined ? areas_improvement : profile?.areas_improvement,
      interests: Array.isArray(interests) ? interests : profile?.interests || [],
      career_goals: Array.isArray(career_goals) ? career_goals : profile?.career_goals || []
    };

    if (profile) {
      profile = db.update('student_profiles', (p) => p.user_id === req.user.id, updates);
    } else {
      profile = db.insert('student_profiles', {
        user_id: req.user.id,
        ...updates
      });
    }

    return res.json({
      message: 'Student profile updated successfully!',
      profile
    });
  } catch (err) {
    console.error('Error updating profile:', err);
    return res.status(500).json({ error: 'Failed to update student profile.' });
  }
});

// POST /api/profile/skills/batch - Set student skills
profileRouter.post('/skills/batch', (req, res) => {
  try {
    const { skills } = req.body; // array of { skill_name, proficiency_level, category? }
    if (!Array.isArray(skills)) {
      return res.status(400).json({ error: 'Skills array is required.' });
    }

    // Delete existing student skills
    db.deleteMany('student_skills', (s) => s.user_id === req.user.id);

    // Insert new skills
    const inserted = skills.map((item) => {
      let catalogItem = db.findOne('skills', (s) => s.skill_name.toLowerCase() === item.skill_name.toLowerCase());
      if (!catalogItem && item.skill_name.trim()) {
        // Auto-register custom skill in catalog if new
        catalogItem = db.insert('skills', {
          skill_name: item.skill_name.trim(),
          category: item.category || 'Custom Skills'
        });
      }

      return db.insert('student_skills', {
        user_id: req.user.id,
        skill_id: catalogItem ? catalogItem.id : null,
        skill_name: item.skill_name.trim(),
        proficiency_level: item.proficiency_level || 'Beginner'
      });
    });

    return res.json({
      message: 'Skills updated successfully!',
      skills: inserted
    });
  } catch (err) {
    console.error('Error saving skills:', err);
    return res.status(500).json({ error: 'Failed to update student skills.' });
  }
});
