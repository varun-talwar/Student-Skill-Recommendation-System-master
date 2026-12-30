import express from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../db/index.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

export const adminRouter = express.Router();

// GET /api/admin/users - Get all users (admin only)
adminRouter.get('/users', authenticate, requireAdmin, async (req, res) => {
  try {
    const users = db.find('users');
    const profiles = db.find('student_profiles');
    
    const usersWithProfiles = users.map(user => {
      const profile = profiles.find(p => p.user_id === user.id);
      return {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        is_admin: user.is_admin || false,
        created_at: user.created_at,
        profile
      };
    });

    return res.json({ users: usersWithProfiles });
  } catch (err) {
    console.error('Admin get users error:', err);
    return res.status(500).json({ error: 'Failed to retrieve users.' });
  }
});

// DELETE /api/admin/users/:id - Delete a user (admin only)
adminRouter.delete('/users/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Prevent admin from deleting themselves
    if (id === req.user.id) {
      return res.status(400).json({ error: 'You cannot delete your own account.' });
    }

    const user = db.findOne('users', (u) => u.id === id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    // Delete user and associated data
    db.delete('users', (u) => u.id === id);
    db.delete('student_profiles', (p) => p.user_id === id);
    db.delete('student_skills', (s) => s.user_id === id);
    db.delete('learning_progress', (l) => l.user_id === id);
    db.delete('learning_logs', (l) => l.user_id === id);

    return res.json({ message: 'User deleted successfully.' });
  } catch (err) {
    console.error('Admin delete user error:', err);
    return res.status(500).json({ error: 'Failed to delete user.' });
  }
});

// PUT /api/admin/users/:id - Update user role (admin only)
adminRouter.put('/users/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { is_admin } = req.body;

    const user = db.findOne('users', (u) => u.id === id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    // Prevent admin from removing their own admin status
    if (id === req.user.id && is_admin === false) {
      return res.status(400).json({ error: 'You cannot remove your own admin privileges.' });
    }

    const updated = db.update('users', (u) => u.id === id, { is_admin: !!is_admin });
    
    return res.json({ 
      message: 'User updated successfully.',
      user: {
        id: updated.id,
        full_name: updated.full_name,
        email: updated.email,
        is_admin: updated.is_admin
      }
    });
  } catch (err) {
    console.error('Admin update user error:', err);
    return res.status(500).json({ error: 'Failed to update user.' });
  }
});

// POST /api/admin/users - Create user (admin only)
adminRouter.post('/users', authenticate, requireAdmin, async (req, res) => {
  try {
    const { full_name, email, password, is_admin } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({ error: 'Full name, email, and password are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const existing = db.findOne('users', (u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);

    const user = db.insert('users', {
      full_name,
      email: email.toLowerCase(),
      password_hash: passwordHash,
      is_admin: !!is_admin
    });

    const profile = db.insert('student_profiles', {
      user_id: user.id,
      college_name: '',
      department: '',
      semester: '1st Semester',
      degree: 'B.Tech / Bachelor',
      branch: 'Computer Science',
      cgpa: 0.0,
      graduation_year: new Date().getFullYear() + 2,
      location: '',
      phone: '',
      academic_strengths: '',
      areas_improvement: '',
      interests: [],
      career_goals: []
    });

    return res.status(201).json({
      message: 'User created successfully.',
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        is_admin: user.is_admin
      },
      profile
    });
  } catch (err) {
    console.error('Admin create user error:', err);
    return res.status(500).json({ error: 'Failed to create user.' });
  }
});