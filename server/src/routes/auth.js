import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { db } from '../db/index.js';
import { CONFIG } from '../config.js';
import { authenticate } from '../middleware/auth.js';

export const authRouter = express.Router();

function createToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.full_name },
    CONFIG.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// POST /api/auth/register
authRouter.post('/register', async (req, res) => {
  try {
    const { full_name, email, password, confirm_password, college_name, department, semester } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({ error: 'Full name, email, and password are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    if (confirm_password && password !== confirm_password) {
      return res.status(400).json({ error: 'Passwords do not match.' });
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
      password_hash: passwordHash
    });

    // Create initial student profile
    const profile = db.insert('student_profiles', {
      user_id: user.id,
      college_name: college_name || '',
      department: department || '',
      semester: semester || '1st Semester',
      degree: 'B.Tech / Bachelor',
      branch: department || 'Computer Science',
      cgpa: 0.0,
      graduation_year: new Date().getFullYear() + 2,
      location: '',
      phone: '',
      academic_strengths: '',
      areas_improvement: '',
      interests: [],
      career_goals: []
    });

    const token = createToken(user);

    return res.status(201).json({
      message: 'Registration successful! Welcome to SkillPath AI.',
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email
      },
      profile
    });
  } catch (err) {
    console.error('Registration error:', err);
    return res.status(500).json({ error: 'Server error during registration. Please try again.' });
  }
});

// POST /api/auth/login
authRouter.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = db.findOne('users', (u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = bcrypt.compareSync(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = createToken(user);
    const profile = db.findOne('student_profiles', (p) => p.user_id === user.id);

    return res.json({
      message: 'Login successful.',
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email
      },
      profile
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Server error during login.' });
  }
});

// POST /api/auth/demo-login (1-click quick demo login as sample student Rahul)
authRouter.post('/demo-login', async (req, res) => {
  try {
    let rahul = db.findOne('users', (u) => u.email === 'rahul@example.com');
    if (!rahul) {
      return res.status(404).json({ error: 'Demo user not seeded yet.' });
    }

    const token = createToken(rahul);
    const profile = db.findOne('student_profiles', (p) => p.user_id === rahul.id);

    return res.json({
      message: 'Welcome to the demo student experience, Rahul!',
      token,
      user: {
        id: rahul.id,
        full_name: rahul.full_name,
        email: rahul.email
      },
      profile
    });
  } catch (err) {
    console.error('Demo login error:', err);
    return res.status(500).json({ error: 'Failed to initiate demo session.' });
  }
});

// POST /api/auth/forgot-password
authRouter.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Please provide your registered email.' });
    }

    const user = db.findOne('users', (u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      // Return success anyway for security so emails cannot be enumerated
      return res.json({
        message: 'If an account with that email exists, password reset instructions have been dispatched.',
        reset_token_simulated: null
      });
    }

    const resetToken = crypto.randomBytes(24).toString('hex');
    const resetExpires = Date.now() + 3600000; // 1 hour

    db.update('users', (u) => u.id === user.id, {
      reset_token: resetToken,
      reset_expires: resetExpires
    });

    return res.json({
      message: 'Password reset link generated successfully. For testing convenience, you may also use the reset link directly.',
      reset_token: resetToken,
      reset_url: `/reset-password?token=${resetToken}`
    });
  } catch (err) {
    console.error('Forgot password error:', err);
    return res.status(500).json({ error: 'Failed to process password reset request.' });
  }
});

// POST /api/auth/reset-password
authRouter.post('/reset-password', async (req, res) => {
  try {
    const { token, new_password, confirm_password } = req.body;

    if (!token || !new_password) {
      return res.status(400).json({ error: 'Reset token and new password are required.' });
    }

    if (new_password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    if (confirm_password && new_password !== confirm_password) {
      return res.status(400).json({ error: 'Passwords do not match.' });
    }

    const user = db.findOne(
      'users',
      (u) => u.reset_token === token && u.reset_expires && u.reset_expires > Date.now()
    );

    if (!user) {
      return res.status(400).json({ error: 'Invalid or expired password reset token.' });
    }

    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(new_password, salt);

    db.update('users', (u) => u.id === user.id, {
      password_hash: passwordHash,
      reset_token: null,
      reset_expires: null
    });

    return res.json({ message: 'Your password has been successfully reset! You can now log in.' });
  } catch (err) {
    console.error('Reset password error:', err);
    return res.status(500).json({ error: 'Failed to reset password.' });
  }
});

// GET /api/auth/me
authRouter.get('/me', authenticate, async (req, res) => {
  try {
    const user = db.findOne('users', (u) => u.id === req.user.id);
    const profile = db.findOne('student_profiles', (p) => p.user_id === req.user.id);
    const studentSkills = db.find('student_skills', (s) => s.user_id === req.user.id);

    return res.json({
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email
      },
      profile,
      skills_count: studentSkills.length
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to retrieve user session.' });
  }
});

// POST /api/auth/admin-login - Admin panel login with password
authRouter.post('/admin-login', async (req, res) => {
  try {
    const { password } = req.body;
    
    if (!password) {
      return res.status(400).json({ error: 'Admin password required.' });
    }
    
    // Hardcoded admin password for demo
    const ADMIN_PASSWORD = '123123';
    
    if (password !== ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Invalid admin password.' });
    }
    
    // Find or create admin user
    let adminUser = db.findOne('users', (u) => u.is_admin === true);
    if (!adminUser) {
      // Create a default admin if none exists
      const bcrypt = (await import('bcryptjs')).default;
      const salt = bcrypt.genSaltSync(10);
      const passwordHash = bcrypt.hashSync('admin123', salt);
      
      adminUser = db.insert('users', {
        full_name: 'Admin',
        email: 'admin@skillpath.ai',
        password_hash: passwordHash,
        is_admin: true
      });
    }
    
    const token = createToken({ ...adminUser, is_admin: true });
    
    return res.json({
      message: 'Admin login successful.',
      token,
      user: {
        id: adminUser.id,
        full_name: adminUser.full_name,
        email: adminUser.email,
        is_admin: true
      }
    });
  } catch (err) {
    console.error('Admin login error:', err);
    return res.status(500).json({ error: 'Failed to login as admin.' });
  }
});
