import express from 'express';
import cors from 'cors';
import { CONFIG } from './config.js';
import { seedDatabase } from './db/seed.js';
import { authRouter } from './routes/auth.js';
import { adminRouter } from './routes/admin.js';
import { profileRouter } from './routes/profile.js';
import { assessmentRouter } from './routes/assessment.js';
import { recommendationRouter } from './routes/recommendations.js';
import { coursesRouter } from './routes/courses.js';
import { projectsRouter } from './routes/projects.js';
import { progressRouter } from './routes/progress.js';
import { settingsRouter } from './routes/settings.js';

const app = express();

// Middlewares
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging in development
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (req.path.startsWith('/api')) {
      console.log(`${req.method} ${req.path} [${res.statusCode}] - ${duration}ms`);
    }
  });
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'SkillPath AI API Server',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Mount modular API routers
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);
app.use('/api/profile', profileRouter);
app.use('/api/assessment', assessmentRouter);
app.use('/api/recommendations', recommendationRouter);
app.use('/api/courses', coursesRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/progress', progressRouter);
app.use('/api/settings', settingsRouter);

// Global 404 handler for unknown API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ error: `API route not found: ${req.method} ${req.originalUrl}` });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Auto-seed database and start server
seedDatabase().then(() => {
  app.listen(CONFIG.PORT, () => {
    console.log(`\n======================================================`);
    console.log(`🚀 SkillPath AI Server running on http://localhost:${CONFIG.PORT}`);
    console.log(`📡 Health Check: http://localhost:${CONFIG.PORT}/api/health`);
    console.log(`======================================================\n`);
  });
}).catch((err) => {
  console.error('Database seeding failed:', err);
  app.listen(CONFIG.PORT, () => {
    console.log(`🚀 SkillPath AI Server running on http://localhost:${CONFIG.PORT} (without seed)`);
  });
});
