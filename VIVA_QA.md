# SkillPath AI – Viva / Project Guide Q&A

## 1. What is this project?
SkillPath AI is a full-stack web app that analyzes a student's profile, skills, assessment scores, interests, and career goals to generate personalized career recommendations, skill gap analysis, learning roadmaps, courses, and projects.

## 2. What problem does it solve?
Students often don't know which skills to learn or which career fits them. This system provides data-driven guidance instead of generic advice.

## 3. What technologies are used?
- Frontend: React 19, TypeScript, Vite, Tailwind CSS, React Router, Recharts, Lucide.
- Backend: Node.js, Express.js (ES modules).
- Database: JSON file-backed relational store (Supabase/PostgreSQL schema compatible).
- Auth: bcryptjs + JWT.

## 4. How does authentication work?
Passwords are hashed with bcryptjs. On login a JWT (7-day expiry) is issued and used to protect routes; queries are scoped to req.user.id.

## 5. How are recommendations calculated?
Career Match Score = (sum of proficiency weights of acquired skills / total required skills) × 100 + interest bonus + target goal bonus, adjusted by assessment scores. Beginner=60%, Intermediate=85%, Advanced=100%.

## 6. What is skill gap analysis?
It compares current proficiency vs target proficiency for a chosen career and flags missing/critical skills.

## 7. What is the assessment module?
A 12-question quiz across programming, logic, technical knowledge, and communication with automated scoring and feedback.

## 8. What are learning paths?
4-phase structured roadmaps from fundamentals to production deployment with milestone check-offs.

## 9. How is progress tracked?
Via learning_progress table: completed courses, projects, hours logged, shown with Recharts charts.

## 10. Database tables?
users, student_profiles, skills, student_skills, assessments, recommendations, courses, projects, learning_progress (9 tables).

## 11. Security measures?
bcrypt hashing, JWT stateless auth, protected routes, user-scoped queries, cascading account deletion requiring confirmation text.

## 12. Demo user?
rahul@example.com / Password123! (Rahul Sharma, 5th sem CS, CGPA 8.2). Expected top match: Data Scientist ~61%.

## 13. How to run?
Install deps in server and client, copy .env, run server (port 5000) and client (port 5173).

## 14. Future scope?
LLM enhancement (Gemini/OpenAI), real Supabase DB, more domains, resume parsing, mentorship.
