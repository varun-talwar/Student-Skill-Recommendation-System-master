import express from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../db/index.js';
import { authenticate } from '../middleware/auth.js';

export const settingsRouter = express.Router();

settingsRouter.use(authenticate);

// PUT /api/settings/password
settingsRouter.put('/password', (req, res) => {
  try {
    const { current_password, new_password, confirm_new_password } = req.body;
    if (!current_password || !new_password) {
      return res.status(400).json({ error: 'Current password and new password are required.' });
    }

    if (new_password.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters.' });
    }

    if (new_password !== confirm_new_password) {
      return res.status(400).json({ error: 'New passwords do not match.' });
    }

    const user = db.findOne('users', (u) => u.id === req.user.id);
    const isMatch = bcrypt.compareSync(current_password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Current password is incorrect.' });
    }

    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(new_password, salt);

    db.update('users', (u) => u.id === req.user.id, {
      password_hash: passwordHash
    });

    return res.json({ message: 'Password updated successfully!' });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to update password.' });
  }
});

// DELETE /api/settings/account
settingsRouter.delete('/account', (req, res) => {
  try {
    const { confirmation_text, password } = req.body;

    if (confirmation_text !== 'DELETE MY ACCOUNT') {
      return res.status(400).json({
        error: 'Please type "DELETE MY ACCOUNT" exactly to confirm account deletion.'
      });
    }

    const user = db.findOne('users', (u) => u.id === req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    if (password) {
      const isMatch = bcrypt.compareSync(password, user.password_hash);
      if (!isMatch) {
        return res.status(401).json({ error: 'Incorrect password.' });
      }
    }

    // Cascade delete user data across all tables
    db.deleteMany('student_profiles', (p) => p.user_id === req.user.id);
    db.deleteMany('student_skills', (s) => s.user_id === req.user.id);
    db.deleteMany('assessments', (a) => a.user_id === req.user.id);
    db.deleteMany('recommendations', (r) => r.user_id === req.user.id);
    db.deleteMany('learning_progress', (lp) => lp.user_id === req.user.id);
    db.deleteMany('learning_logs', (ll) => ll.user_id === req.user.id);
    db.delete('users', (u) => u.id === req.user.id);

    return res.json({ message: 'Account and associated student records have been permanently deleted.' });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to delete account.' });
  }
});
