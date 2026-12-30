# SkillPath AI – Student Skill Recommendation System
**AI-Powered Personalized Learning and Career Guidance Platform for Students**

![SkillPath AI Dashboard](https://img.shields.io/badge/Status-Production--Ready-success?style=for-the-badge)
![React 19](https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript%20%2B%20Tailwind-indigo?style=for-the-badge)
![Express Node](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-purple?style=for-the-badge)
![Database](https://img.shields.io/badge/Database-Relational%20JSON%20%2F%20Supabase-cyan?style=for-the-badge)

SkillPath AI is a premium, fully responsive, and modern full-stack web application designed to help collegiate students analyze their academic background, technical skills, soft skills, strengths, weaknesses, and career aspirations to receive transparent, data-driven skill recommendations and step-by-step career roadmaps.

---

## 🌟 Key Capabilities

- **Intelligent Career Matching**: Ranks 10+ tech domains (Data Science, AI/ML, Full Stack, Cloud/DevOps, Cybersecurity, Mobile, UI/UX) based on the student's verified skills and stated career targets.
- **Skill Gap Analysis Matrix**: Interactive side-by-side comparison tables highlighting Current Proficiency vs Target Proficiency and flagging critical missing competencies.
- **Interactive Diagnostic Assessment**: 12-question quiz testing Programming Foundations, Logical Reasoning, Technical Knowledge, and Communication with automated scoring and instant feedback.
- **Personalized 4-Phase Learning Roadmaps**: Structured phases from fundamentals to production-grade deployment with milestone check-offs.
- **Curated Course Recommendations**: Direct, verified links to accredited courses from Coursera, edX, Udemy, freeCodeCamp, YouTube, and NPTEL.
- **Practical Portfolio Projects**: Categorized into Beginner, Intermediate, and Advanced tiers with detailed tech stacks and expected deliverables.
- **Progress Analytics**: Real-time tracking of completed courses, built projects, logged learning hours, and interactive Recharts charts.
- **1-Click Demo Experience**: Instant access to the sample student experience (Rahul Sharma, 5th Sem Computer Science, CGPA 8.2) for quick evaluation.

---

## 🏗️ Technology Stack

### Frontend
- **Framework**: React 19 with TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS v4 with custom SaaS color palette
- **Icons**: Lucide React
- **Analytics & Data Visualization**: Recharts (Horizontal Bar Charts, Vertical Bar Charts, Donut Pie Charts, Radar Charts)
- **Routing**: React Router DOM (v7)

### Backend
- **Runtime**: Node.js v24+
- **API Framework**: Express.js (ES Modules)
- **Security & Cryptography**: `bcryptjs` (password hashing), `jsonwebtoken` (JWT tokens)
- **Database**: Relational file-backed database store with full ACID JSON persistence, relational lookups, and Supabase PostgreSQL schema compatibility.
- **AI Recommendation Engine**: Deterministic multi-factor mathematical scoring engine with optional Gemini / OpenAI LLM enhancement.

---

## 📐 Recommendation Scoring Methodology

SkillPath AI utilizes a transparent mathematical formulation:

$$\text{Career Match Score} = \left( \frac{\sum \text{Proficiency Weights of Acquired Skills}}{\text{Total Required Skills for Career}} \right) \times 100 + \text{Interest Bonus} + \text{Target Goal Bonus}$$

### Weighting Breakdown:
| Factor | Weight / Multiplier |
|---|---|
| **Beginner Proficiency** | 60% credit |
| **Intermediate Proficiency** | 85% credit |
| **Advanced Proficiency** | 100% credit |
| **Interest Alignment** | Up to +10% bonus credit |
| **Target Career Goal Alignment** | Up to +18% target prioritization bonus |
| **Verified Assessment Scores** | ±10% scale adjustment based on quiz accuracy |

*Disclaimer: Recommendations provide algorithmic guidance to focus personal study and project building, not guaranteed employment eligibility.*

---

## 🗄️ Database Design

The system implements 9 relational tables:

1. **`users`**: `id`, `full_name`, `email`, `password_hash`, `reset_token`, `reset_expires`, `created_at`
2. **`student_profiles`**: `id`, `user_id`, `college_name`, `department`, `semester`, `degree`, `branch`, `cgpa`, `graduation_year`, `location`, `phone`, `academic_strengths`, `areas_improvement`, `interests`, `career_goals`
3. **`skills`**: `id`, `skill_name`, `category`
4. **`student_skills`**: `id`, `user_id`, `skill_id`, `skill_name`, `proficiency_level` (Beginner, Intermediate, Advanced)
5. **`assessments`**: `id`, `user_id`, `score`, `total_questions`, `correct_answers`, `category_scores`, `strong_skills`, `weak_skills`, `recommended_skills`, `assessment_date`
6. **`recommendations`**: `id`, `user_id`, `recommendation_type`, `recommendation_data`, `created_at`
7. **`courses`**: `id`, `course_name`, `skill_name`, `difficulty`, `platform`, `duration`, `course_url`, `description`, `rating`
8. **`projects`**: `id`, `project_name`, `description`, `difficulty`, `required_skills`, `tech_stack`, `expected_outcome`, `estimated_hours`
9. **`learning_progress`**: `id`, `user_id`, `item_type`, `item_id`, `item_title`, `status`, `progress_percentage`, `completed_at`

---

## 🚀 Installation & Local Setup

### Prerequisites
- Node.js (v18.0.0 or higher, tested on Node v24)
- npm (v9.0.0 or higher)

### 1. Clone or Open Project
```bash
cd skillpath-ai
```

### 2. Install Server Dependencies
```bash
cd server
npm install
```

### 3. Install Client Dependencies
```bash
cd ../client
npm install
```

### 4. Configure Environment Variables
Copy `.env.example` in both root and `server`:
```bash
# In server directory
cp .env.example .env
```
Default values work out of the box without any third-party credentials.

### 5. Start the Application

**Option A — Run Both Concurrently (From Root):**
```bash
cd ..
npm run dev:server    # Terminal 1: Starts Express on http://localhost:5000
npm run dev:client    # Terminal 2: Starts Vite on http://localhost:5173
```

**Option B — Independent Start:**
- **Backend API**:
  ```bash
  cd server
  npm run dev
  # Output: 🚀 SkillPath AI Server running on http://localhost:5000
  ```
- **Frontend Client**:
  ```bash
  cd client
  npm run dev
  # Output: ➜ Local: http://localhost:5173/
  ```

---

## 🧪 Testing Walkthrough (Sample Student "Rahul")

You can evaluate the complete user journey using the pre-seeded student profile:

- **Email**: `rahul@example.com`
- **Password**: `Password123!`
- **Or Click**: `⚡ 1-Click Demo` on the Login page or Landing page navbar.

### Profile Attributes:
- **Name**: Rahul Sharma
- **College**: National Institute of Technology
- **Department**: Computer Science (5th Semester, CGPA 8.2)
- **Technical Skills**: Python (Intermediate), Java (Beginner), SQL (Intermediate), HTML (Intermediate), CSS (Intermediate)
- **Soft Skills**: Communication, Teamwork, Problem Solving
- **Interests**: Artificial Intelligence, Data Science
- **Career Goal**: Data Scientist

### Verified System Outcomes for Rahul:
1. **Analyzes Profile**: Aggregates academic standing, semester level, and skill proficiencies.
2. **Top Career Alignment**: Computes **Data Scientist** with 61% match score.
3. **Skill Gap Detection**: Identifies missing competencies: *Statistics, Machine Learning, Data Science, Data Visualization, Pandas, NumPy*.
4. **Course Recommendations**: Suggests *Python for Everybody*, *Machine Learning Specialization (Coursera)*, *The Complete SQL Bootcamp (Udemy)*, *Probability & Statistics (edX)*.
5. **Project Recommendations**: Suggests *Student Performance Analytics Dashboard (Intermediate)* and *Housing Price Prediction Engine (Intermediate)*.
6. **Roadmap Generation**: Builds a customized 4-Phase sequential roadmap.

---

## 🔒 Security & Best Practices

- **Password Encryption**: All passwords securely hashed using `bcryptjs` with salt rounds. Plaintext passwords are never stored.
- **Stateless Authentication**: High-entropy JWT tokens with 7-day expiration.
- **Protected Routing**: Protected client routes redirect unauthenticated users to `/login`.
- **Data Isolation**: All database queries strictly scope access to `req.user.id`.
- **Secure Account Deletion**: Destructive account deletion requires typing `"DELETE MY ACCOUNT"` and cascades across all child records.

---

## 📄 License
This project is open-source under the MIT License.
