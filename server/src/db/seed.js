import bcrypt from 'bcryptjs';
import { db } from './index.js';

export const INITIAL_SKILLS = [
  // Programming Languages
  { skill_name: 'Python', category: 'Programming Languages' },
  { skill_name: 'Java', category: 'Programming Languages' },
  { skill_name: 'C', category: 'Programming Languages' },
  { skill_name: 'C++', category: 'Programming Languages' },
  { skill_name: 'JavaScript', category: 'Programming Languages' },
  { skill_name: 'TypeScript', category: 'Programming Languages' },
  { skill_name: 'Go', category: 'Programming Languages' },
  { skill_name: 'Rust', category: 'Programming Languages' },

  // Web Development
  { skill_name: 'HTML', category: 'Web Development' },
  { skill_name: 'CSS', category: 'Web Development' },
  { skill_name: 'React', category: 'Web Development' },
  { skill_name: 'Node.js', category: 'Web Development' },
  { skill_name: 'Express.js', category: 'Web Development' },
  { skill_name: 'Next.js', category: 'Web Development' },
  { skill_name: 'Tailwind CSS', category: 'Web Development' },
  { skill_name: 'Vue.js', category: 'Web Development' },
  { skill_name: 'REST APIs', category: 'Web Development' },
  { skill_name: 'GraphQL', category: 'Web Development' },

  // Data Science & AI/ML
  { skill_name: 'SQL', category: 'Data Science & Databases' },
  { skill_name: 'MongoDB', category: 'Data Science & Databases' },
  { skill_name: 'PostgreSQL', category: 'Data Science & Databases' },
  { skill_name: 'Data Science', category: 'Data Science & AI' },
  { skill_name: 'Machine Learning', category: 'Data Science & AI' },
  { skill_name: 'Artificial Intelligence', category: 'Data Science & AI' },
  { skill_name: 'Deep Learning', category: 'Data Science & AI' },
  { skill_name: 'Pandas', category: 'Data Science & AI' },
  { skill_name: 'NumPy', category: 'Data Science & AI' },
  { skill_name: 'Scikit-Learn', category: 'Data Science & AI' },
  { skill_name: 'TensorFlow', category: 'Data Science & AI' },
  { skill_name: 'PyTorch', category: 'Data Science & AI' },
  { skill_name: 'Statistics', category: 'Data Science & AI' },
  { skill_name: 'Data Visualization', category: 'Data Science & AI' },
  { skill_name: 'NLP', category: 'Data Science & AI' },
  { skill_name: 'Computer Vision', category: 'Data Science & AI' },

  // Cloud & DevOps
  { skill_name: 'Cloud Computing', category: 'Cloud & DevOps' },
  { skill_name: 'AWS', category: 'Cloud & DevOps' },
  { skill_name: 'Docker', category: 'Cloud & DevOps' },
  { skill_name: 'Kubernetes', category: 'Cloud & DevOps' },
  { skill_name: 'Linux', category: 'Cloud & DevOps' },
  { skill_name: 'Git', category: 'Cloud & DevOps' },
  { skill_name: 'CI/CD', category: 'Cloud & DevOps' },

  // Cybersecurity
  { skill_name: 'Cybersecurity', category: 'Cybersecurity' },
  { skill_name: 'Network Security', category: 'Cybersecurity' },
  { skill_name: 'Cryptography', category: 'Cybersecurity' },
  { skill_name: 'Ethical Hacking', category: 'Cybersecurity' },

  // Mobile & Design
  { skill_name: 'Mobile App Development', category: 'Mobile & Design' },
  { skill_name: 'Flutter', category: 'Mobile & Design' },
  { skill_name: 'React Native', category: 'Mobile & Design' },
  { skill_name: 'UI/UX Design', category: 'Mobile & Design' },
  { skill_name: 'Figma', category: 'Mobile & Design' },
  { skill_name: 'Wireframing', category: 'Mobile & Design' },

  // Soft Skills
  { skill_name: 'Communication', category: 'Soft Skills' },
  { skill_name: 'Leadership', category: 'Soft Skills' },
  { skill_name: 'Problem Solving', category: 'Soft Skills' },
  { skill_name: 'Teamwork', category: 'Soft Skills' },
  { skill_name: 'Creativity', category: 'Soft Skills' },
  { skill_name: 'Time Management', category: 'Soft Skills' },
  { skill_name: 'Critical Thinking', category: 'Soft Skills' },
  { skill_name: 'Adaptability', category: 'Soft Skills' }
];

export const CAREER_PROFILES = [
  {
    id: 'career_data_scientist',
    title: 'Data Scientist',
    category: 'Data Science',
    short_desc: 'Extract actionable insights, build predictive statistical models, and empower data-driven decisions.',
    description: 'Data Scientists combine programming, domain expertise, and statistical acumen to interpret complex datasets and train predictive machine learning models that solve strategic business challenges.',
    required_skills: ['Python', 'SQL', 'Statistics', 'Machine Learning', 'Data Science', 'Data Visualization', 'Pandas', 'NumPy'],
    required_soft_skills: ['Problem Solving', 'Communication', 'Critical Thinking'],
    median_salary: '$120,000 / ₹14,00,000',
    roadmap_phases: [
      {
        phase: 1,
        title: 'Programming & Data Fundamentals',
        duration: '4-6 Weeks',
        skills: ['Python', 'SQL', 'NumPy', 'Pandas'],
        description: 'Master Python fundamentals, database queries, and exploratory data manipulation using Pandas.'
      },
      {
        phase: 2,
        title: 'Statistical Modeling & Data Storytelling',
        duration: '6-8 Weeks',
        skills: ['Statistics', 'Data Visualization', 'Matplotlib', 'Seaborn'],
        description: 'Deep-dive into hypothesis testing, probability distributions, regression, and impactful chart visualizers.'
      },
      {
        phase: 3,
        title: 'Machine Learning & Predictive Systems',
        duration: '8-10 Weeks',
        skills: ['Machine Learning', 'Scikit-Learn', 'Feature Engineering'],
        description: 'Train supervised and unsupervised models (Decision Trees, Ensemble methods, Clustering, Model Evaluation).'
      },
      {
        phase: 4,
        title: 'Production Deployment & Capstone Projects',
        duration: '6-8 Weeks',
        skills: ['Docker', 'Cloud Computing', 'Git', 'Model Monitoring'],
        description: 'Deploy interactive dashboards, publish portfolio projects on GitHub, and package models as REST APIs.'
      }
    ]
  },
  {
    id: 'career_ai_engineer',
    title: 'AI / Machine Learning Engineer',
    category: 'Artificial Intelligence',
    short_desc: 'Design, train, and deploy state-of-the-art neural networks, generative AI agents, and computer vision systems.',
    description: 'AI and Machine Learning Engineers architect scalable artificial intelligence systems, operationalizing neural architectures, Large Language Models, and deep learning pipelines in production clouds.',
    required_skills: ['Python', 'Machine Learning', 'Artificial Intelligence', 'Deep Learning', 'PyTorch', 'TensorFlow', 'Mathematics', 'Docker'],
    required_soft_skills: ['Critical Thinking', 'Problem Solving', 'Creativity'],
    median_salary: '$135,000 / ₹18,00,000',
    roadmap_phases: [
      {
        phase: 1,
        title: 'Mathematical Foundations & Python Mastery',
        duration: '4-6 Weeks',
        skills: ['Python', 'Linear Algebra', 'Calculus', 'NumPy'],
        description: 'Build mathematical intuition for gradients, matrix transformations, and vectorized computing.'
      },
      {
        phase: 2,
        title: 'Classical Machine Learning',
        duration: '6 Weeks',
        skills: ['Machine Learning', 'Scikit-Learn', 'Feature Engineering'],
        description: 'Master regression, classifiers, clustering algorithms, cross-validation, and metrics (ROC-AUC, F1).'
      },
      {
        phase: 3,
        title: 'Deep Learning & Neural Architectures',
        duration: '8-10 Weeks',
        skills: ['Deep Learning', 'PyTorch', 'TensorFlow', 'NLP', 'Computer Vision'],
        description: 'Train Convolutional Neural Networks (CNNs), Transformers, Attention Mechanisms, and fine-tune LLMs.'
      },
      {
        phase: 4,
        title: 'MLOps & Scalable Deployment',
        duration: '6 Weeks',
        skills: ['Docker', 'AWS', 'REST APIs', 'FastAPI', 'CI/CD'],
        description: 'Package deep learning pipelines into high-throughput containerized inference microservices.'
      }
    ]
  },
  {
    id: 'career_fullstack_dev',
    title: 'Full Stack Developer',
    category: 'Web Development',
    short_desc: 'Architect seamless end-to-end web experiences spanning modern reactive frontends and robust scalable backends.',
    description: 'Full Stack Developers bridge user interfaces and backend server architectures, delivering responsive client experiences backed by performant APIs and relational/NoSQL data layers.',
    required_skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'Express.js', 'SQL', 'MongoDB', 'Git'],
    required_soft_skills: ['Teamwork', 'Communication', 'Time Management'],
    median_salary: '$110,000 / ₹12,00,000',
    roadmap_phases: [
      {
        phase: 1,
        title: 'Frontend Foundations',
        duration: '4 Weeks',
        skills: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
        description: 'Build responsive, accessible layouts and master modern ECMAScript, asynchronous DOM events, and fetch APIs.'
      },
      {
        phase: 2,
        title: 'Modern Single Page Applications',
        duration: '6 Weeks',
        skills: ['React', 'TypeScript', 'State Management', 'REST APIs'],
        description: 'Develop dynamic, component-driven client applications with hooks, routing, and type safety.'
      },
      {
        phase: 3,
        title: 'Backend Services & Database Architecture',
        duration: '6 Weeks',
        skills: ['Node.js', 'Express.js', 'SQL', 'PostgreSQL', 'MongoDB'],
        description: 'Build secure RESTful APIs, authenticate with JWT/OAuth, hash passwords, and design relational schemas.'
      },
      {
        phase: 4,
        title: 'Testing, Cloud Deployment & DevOps',
        duration: '4-6 Weeks',
        skills: ['Docker', 'AWS', 'Git', 'CI/CD'],
        description: 'Containerize full stack applications and deploy production instances with continuous integration.'
      }
    ]
  },
  {
    id: 'career_frontend_dev',
    title: 'Frontend Developer',
    category: 'Web Development',
    short_desc: 'Craft intuitive, lightning-fast, and responsive digital interfaces with modern frameworks and CSS.',
    description: 'Frontend Developers specialize in crafting visually stunning, accessible, and high-performance user interfaces that captivate users across every device and browser.',
    required_skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'UI/UX Design', 'Git'],
    required_soft_skills: ['Creativity', 'Communication', 'Attention to Detail'],
    median_salary: '$95,000 / ₹10,00,000',
    roadmap_phases: [
      {
        phase: 1,
        title: 'Modern CSS & Semantic HTML',
        duration: '4 Weeks',
        skills: ['HTML', 'CSS', 'Tailwind CSS', 'Responsive Design'],
        description: 'Master flexbox, grid layouts, fluid typography, and WCAG accessibility standards.'
      },
      {
        phase: 2,
        title: 'Core JavaScript & DOM',
        duration: '5 Weeks',
        skills: ['JavaScript', 'TypeScript', 'Web APIs'],
        description: 'Master ES6+, closures, promises, event loops, and strict TypeScript types.'
      },
      {
        phase: 3,
        title: 'Component Architecture & State',
        duration: '6 Weeks',
        skills: ['React', 'Next.js', 'State Management'],
        description: 'Build modular, maintainable UI systems with custom hooks and optimized rendering.'
      },
      {
        phase: 4,
        title: 'Performance & Portfolio',
        duration: '4 Weeks',
        skills: ['LCP Optimization', 'Git', 'Vercel Deployment'],
        description: 'Optimize Core Web Vitals, code-splitting, animations, and deploy interactive portfolios.'
      }
    ]
  },
  {
    id: 'career_backend_dev',
    title: 'Backend Developer',
    category: 'Web Development',
    short_desc: 'Engineer resilient microservices, high-throughput database systems, and secure API gateways.',
    description: 'Backend Developers architect the engine behind web applications: building fault-tolerant server logic, caching layers, database migrations, and secure authentication protocols.',
    required_skills: ['Node.js', 'Express.js', 'Python', 'Java', 'SQL', 'PostgreSQL', 'MongoDB', 'Docker', 'REST APIs', 'Git'],
    required_soft_skills: ['Problem Solving', 'Critical Thinking', 'Teamwork'],
    median_salary: '$105,000 / ₹12,50,000',
    roadmap_phases: [
      {
        phase: 1,
        title: 'Server Runtime & API Protocols',
        duration: '4-6 Weeks',
        skills: ['Node.js', 'Express.js', 'HTTP/HTTPS', 'REST APIs'],
        description: 'Design RESTful API specifications, handle streams, error middlewares, and CORS.'
      },
      {
        phase: 2,
        title: 'Database Engineering & Performance',
        duration: '6 Weeks',
        skills: ['SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Indexing'],
        description: 'Master query optimization, relational joins, ACID transactions, and caching strategies.'
      },
      {
        phase: 3,
        title: 'Security & Authentication',
        duration: '4 Weeks',
        skills: ['JWT', 'OAuth2', 'Bcrypt', 'Rate Limiting', 'Sanitization'],
        description: 'Fortify endpoints against OWASP Top 10 vulnerabilities, enforce RBAC, and secure token refresh cycles.'
      },
      {
        phase: 4,
        title: 'Containers & Cloud Architecture',
        duration: '6 Weeks',
        skills: ['Docker', 'AWS', 'Kubernetes', 'CI/CD'],
        description: 'Deploy distributed microservices, handle load balancing, and monitor server metrics.'
      }
    ]
  },
  {
    id: 'career_data_analyst',
    title: 'Data Analyst',
    category: 'Data Science',
    short_desc: 'Transform raw corporate data into strategic executive dashboards, KPI trends, and business narratives.',
    description: 'Data Analysts bridge the gap between numbers and strategy, utilizing SQL, Python, and business intelligence tools to answer critical questions and forecast growth.',
    required_skills: ['SQL', 'Python', 'Data Visualization', 'Pandas', 'Statistics', 'Communication'],
    required_soft_skills: ['Communication', 'Critical Thinking', 'Problem Solving'],
    median_salary: '$85,000 / ₹9,00,000',
    roadmap_phases: [
      {
        phase: 1,
        title: 'Advanced SQL Querying',
        duration: '4 Weeks',
        skills: ['SQL', 'Window Functions', 'CTEs', 'Database Joins'],
        description: 'Write complex analytical queries, cohort analyses, and aggregations.'
      },
      {
        phase: 2,
        title: 'Python for Data Wrangling',
        duration: '4 Weeks',
        skills: ['Python', 'Pandas', 'NumPy'],
        description: 'Clean dirty records, handle missing values, and normalize business data frames.'
      },
      {
        phase: 3,
        title: 'Business Statistics & Forecasting',
        duration: '4 Weeks',
        skills: ['Statistics', 'A/B Testing', 'Hypothesis Testing'],
        description: 'Calculate statistical significance, evaluate product experiments, and analyze churn.'
      },
      {
        phase: 4,
        title: 'Dashboarding & Executive Storytelling',
        duration: '4 Weeks',
        skills: ['Data Visualization', 'Storytelling', 'Executive Presentations'],
        description: 'Build automated reporting pipelines and present actionable insights to decision makers.'
      }
    ]
  },
  {
    id: 'career_cybersecurity',
    title: 'Cybersecurity Analyst',
    category: 'Cybersecurity',
    short_desc: 'Protect organizational digital assets, detect intrusions, audit vulnerabilities, and enforce defense systems.',
    description: 'Cybersecurity Analysts safeguard networks, endpoints, and cloud infrastructure against unauthorized penetration, malicious attacks, and data breaches.',
    required_skills: ['Cybersecurity', 'Network Security', 'Linux', 'Cryptography', 'Ethical Hacking', 'Python'],
    required_soft_skills: ['Critical Thinking', 'Problem Solving', 'Adaptability'],
    median_salary: '$108,000 / ₹13,00,000',
    roadmap_phases: [
      {
        phase: 1,
        title: 'Networking & Operating Systems Foundations',
        duration: '5 Weeks',
        skills: ['Linux', 'Network Security', 'TCP/IP', 'Wireshark'],
        description: 'Understand OSI model, packet routing, DNS, firewall rules, and Linux CLI administration.'
      },
      {
        phase: 2,
        title: 'Threat Analysis & Cryptography',
        duration: '6 Weeks',
        skills: ['Cryptography', 'PKI', 'Threat Modeling', 'Vulnerability Assessment'],
        description: 'Implement symmetric/asymmetric encryption, hashing, and evaluate common CVE attack vectors.'
      },
      {
        phase: 3,
        title: 'Defensive Security & SIEM',
        duration: '6 Weeks',
        skills: ['Cybersecurity', 'Log Analysis', 'Incident Response', 'SOC Operations'],
        description: 'Monitor intrusion detection systems (IDS/IPS), parse security events, and coordinate incident responses.'
      },
      {
        phase: 4,
        title: 'Ethical Hacking & Compliance',
        duration: '6 Weeks',
        skills: ['Ethical Hacking', 'Penetration Testing', 'OWASP Top 10', 'Security Auditing'],
        description: 'Conduct authorized white-hat penetration tests and craft audit reports.'
      }
    ]
  },
  {
    id: 'career_cloud_engineer',
    title: 'Cloud & DevOps Engineer',
    category: 'Cloud Computing',
    short_desc: 'Provision scalable cloud infrastructure, automate deployment pipelines, and ensure 99.99% uptime.',
    description: 'Cloud Engineers build, automate, and maintain cloud environments on AWS, GCP, and Azure, orchestrating containerized clusters and automated continuous deployment workflows.',
    required_skills: ['Cloud Computing', 'AWS', 'Docker', 'Kubernetes', 'Linux', 'CI/CD', 'Git', 'Python'],
    required_soft_skills: ['Problem Solving', 'Teamwork', 'Time Management'],
    median_salary: '$125,000 / ₹15,00,000',
    roadmap_phases: [
      {
        phase: 1,
        title: 'Linux Systems & Networking Essentials',
        duration: '4 Weeks',
        skills: ['Linux', 'Bash Scripting', 'Git', 'Networking'],
        description: 'Automate server tasks via Shell scripts, manage SSH keys, permissions, and network sockets.'
      },
      {
        phase: 2,
        title: 'Cloud Infrastructure & AWS Core',
        duration: '6 Weeks',
        skills: ['Cloud Computing', 'AWS', 'EC2', 'S3', 'VPC', 'IAM'],
        description: 'Provision secure virtual networks, auto-scaling compute groups, and serverless architectures.'
      },
      {
        phase: 3,
        title: 'Containers & Microservice Orchestration',
        duration: '6 Weeks',
        skills: ['Docker', 'Kubernetes', 'Container Registries'],
        description: 'Create multi-stage Docker builds, orchestrate pods, services, and ingresses in Kubernetes.'
      },
      {
        phase: 4,
        title: 'Infrastructure as Code & CI/CD Pipelines',
        duration: '6 Weeks',
        skills: ['CI/CD', 'GitHub Actions', 'Terraform', 'Monitoring'],
        description: 'Automate build-test-deploy cycles with GitHub Actions and declare cloud infrastructure declaratively.'
      }
    ]
  },
  {
    id: 'career_mobile_dev',
    title: 'Mobile App Developer',
    category: 'Mobile App Development',
    short_desc: 'Build fluid, native-grade mobile applications for millions of iOS and Android smartphones.',
    description: 'Mobile App Developers design engaging handheld experiences, integrating offline caches, camera and location sensors, and asynchronous REST APIs into high-performance native and cross-platform apps.',
    required_skills: ['Mobile App Development', 'Flutter', 'React Native', 'JavaScript', 'TypeScript', 'REST APIs', 'Git'],
    required_soft_skills: ['Creativity', 'Attention to Detail', 'Problem Solving'],
    median_salary: '$100,000 / ₹11,00,000',
    roadmap_phases: [
      {
        phase: 1,
        title: 'Cross-Platform Framework Basics',
        duration: '4 Weeks',
        skills: ['Flutter', 'React Native', 'Mobile UI Components'],
        description: 'Master widgets, flex layouts, touch gestures, and responsive mobile rendering.'
      },
      {
        phase: 2,
        title: 'State Management & Device Hardware',
        duration: '6 Weeks',
        skills: ['State Management', 'Geolocation', 'Camera API', 'Local Storage'],
        description: 'Implement robust application state and tap into native device sensors and secure offline storage.'
      },
      {
        phase: 3,
        title: 'Networking & Push Notifications',
        duration: '5 Weeks',
        skills: ['REST APIs', 'Firebase', 'Push Notifications', 'Auth'],
        description: 'Synchronize client data with backend servers, implement social logins, and trigger real-time alerts.'
      },
      {
        phase: 4,
        title: 'App Store Deployment & Performance',
        duration: '4 Weeks',
        skills: ['App Store Guidelines', 'Google Play Console', 'CI/CD for Mobile'],
        description: 'Profile 60fps frame rates, minimize APK/IPA bundle sizes, and release to App Stores.'
      }
    ]
  },
  {
    id: 'career_ui_ux',
    title: 'UI/UX Designer',
    category: 'UI/UX Design',
    short_desc: 'Conduct user research, design wireframes, design intuitive user flows, and build interactive design systems in Figma.',
    description: 'UI/UX Designers ensure digital products are not only beautiful but also intuitive, accessible, and delightful to use through research, wireframing, and interactive design systems.',
    required_skills: ['UI/UX Design', 'Figma', 'Wireframing', 'HTML', 'CSS', 'Creativity'],
    required_soft_skills: ['Creativity', 'Communication', 'Empathy', 'Teamwork'],
    median_salary: '$92,000 / ₹10,00,000',
    roadmap_phases: [
      {
        phase: 1,
        title: 'Design Principles & User Psychology',
        duration: '3 Weeks',
        skills: ['UI/UX Design', 'Color Theory', 'Typography', 'Visual Hierarchy'],
        description: 'Master fundamental design principles, Gestalt laws, accessibility standards, and typography scale.'
      },
      {
        phase: 2,
        title: 'Figma Mastery & Component Systems',
        duration: '5 Weeks',
        skills: ['Figma', 'Auto-Layout', 'Design Tokens', 'Variants'],
        description: 'Build production-grade atomic design component systems with responsive auto-layout in Figma.'
      },
      {
        phase: 3,
        title: 'User Research & Prototyping',
        duration: '4 Weeks',
        skills: ['User Interviews', 'Personas', 'Interactive Prototyping', 'Usability Testing'],
        description: 'Conduct real user testing, map out journey maps, and build clickable micro-interaction prototypes.'
      },
      {
        phase: 4,
        title: 'Case Studies & Developer Handoff',
        duration: '4 Weeks',
        skills: ['Design Documentation', 'Developer Handoff', 'Portfolio Case Studies'],
        description: 'Create end-to-end UX case studies and document component specs for engineering handoff.'
      }
    ]
  }
];

export const INITIAL_COURSES = [
  {
    "course_name": "Python for Everybody Specialization",
    "skill_name": "Python",
    "difficulty": "Beginner",
    "platform": "Coursera",
    "duration": "3 Months (3 hrs/week)",
    "course_url": "https://www.coursera.org/specializations/python",
    "description": "Learn to Program and Analyze Data with Python. Develop programs to gather, clean, analyze, and visualize data.",
    "rating": 4.8
  },
  {
    "course_name": "CS50: Introduction to Computer Science",
    "skill_name": "C",
    "difficulty": "Beginner",
    "platform": "edX",
    "duration": "12 Weeks",
    "course_url": "https://www.edx.org/cs50",
    "description": "An introduction to the intellectual enterprises of computer science and the art of programming from Harvard University.",
    "rating": 4.9
  },
  {
    "course_name": "Machine Learning Specialization",
    "skill_name": "Machine Learning",
    "difficulty": "Intermediate",
    "platform": "Coursera",
    "duration": "3 Months (9 hrs/week)",
    "course_url": "https://www.coursera.org/specializations/machine-learning-introduction",
    "description": "Master foundational machine learning concepts by AI pioneer Andrew Ng and Stanford Online.",
    "rating": 4.9
  },
  {
    "course_name": "The Complete SQL Bootcamp",
    "skill_name": "SQL",
    "difficulty": "Beginner",
    "platform": "Udemy",
    "duration": "9 Hours",
    "course_url": "https://www.udemy.com/course/the-complete-sql-bootcamp/",
    "description": "Become an expert at SQL querying, joins, aggregations, and database analysis with PostgreSQL.",
    "rating": 4.7
  },
  {
    "course_name": "Full Stack Open - Modern Web Development",
    "skill_name": "React",
    "difficulty": "Intermediate",
    "platform": "freeCodeCamp",
    "duration": "Self-Paced (80 Hours)",
    "course_url": "https://fullstackopen.com/en/",
    "description": "Deep dive into modern web development with JavaScript, React, Redux, Node.js, REST APIs, and GraphQL.",
    "rating": 4.9
  },
  {
    "course_name": "Data Structures and Algorithms",
    "skill_name": "Java",
    "difficulty": "Intermediate",
    "platform": "NPTEL",
    "duration": "12 Weeks",
    "course_url": "https://nptel.ac.in/courses/106102064",
    "description": "Rigorous algorithmic thinking, asymptotic complexity, tree structures, dynamic programming by IIT faculty.",
    "rating": 4.7
  },
  {
    "course_name": "Deep Learning Specialization",
    "skill_name": "Deep Learning",
    "difficulty": "Advanced",
    "platform": "Coursera",
    "duration": "5 Months (8 hrs/week)",
    "course_url": "https://www.coursera.org/specializations/deep-learning",
    "description": "Master Deep Learning, Neural Networks, CNNs, Sequence Models, and Transformers with DeepLearning.AI.",
    "rating": 4.9
  },
  {
    "course_name": "AWS Certified Cloud Practitioner Training",
    "skill_name": "Cloud Computing",
    "difficulty": "Beginner",
    "platform": "YouTube",
    "duration": "14 Hours",
    "course_url": "https://www.youtube.com/watch?v=SOTamWNgDKc",
    "description": "Comprehensive free video course covering core cloud infrastructure, IAM security, S3, EC2, and VPCs.",
    "rating": 4.8
  },
  {
    "course_name": "Google Cybersecurity Professional Certificate",
    "skill_name": "Cybersecurity",
    "difficulty": "Beginner",
    "platform": "Coursera",
    "duration": "6 Months (7 hrs/week)",
    "course_url": "https://www.coursera.org/professional-certificates/google-cybersecurity",
    "description": "Get on the fast track to a career in cybersecurity with hands-on practice in SIEM, Python, and Linux defense.",
    "rating": 4.8
  },
  {
    "course_name": "React 18 Full Course & Projects",
    "skill_name": "React",
    "difficulty": "Beginner",
    "platform": "freeCodeCamp",
    "duration": "12 Hours",
    "course_url": "https://www.youtube.com/watch?v=bMknfKXIFA8",
    "description": "Complete hands-on tutorial covering components, JSX, hooks, useEffect, context, and production deployment.",
    "rating": 4.8
  },
  {
    "course_name": "Applied Data Science with Python",
    "skill_name": "Data Science",
    "difficulty": "Intermediate",
    "platform": "Coursera",
    "duration": "5 Months (4 hrs/week)",
    "course_url": "https://www.coursera.org/specializations/data-science-python",
    "description": "Learn data analysis, visualization, statistical modeling, machine learning, and text analysis with Python.",
    "rating": 4.6
  },
  {
    "course_name": "Figma UI UX Design Essentials",
    "skill_name": "UI/UX Design",
    "difficulty": "Beginner",
    "platform": "Udemy",
    "duration": "11.5 Hours",
    "course_url": "https://www.udemy.com/course/figma-ui-ux-design-essentials/",
    "description": "Master modern UI/UX design workflow, interactive micro-prototypes, responsive components, and design systems.",
    "rating": 4.8
  },
  {
    "course_name": "Docker & Kubernetes: The Practical Guide",
    "skill_name": "Docker",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "23 Hours",
    "course_url": "https://www.udemy.com/course/docker-kubernetes-the-practical-guide/",
    "description": "Build, test and deploy Docker applications with Kubernetes clusters from development to cloud production.",
    "rating": 4.8
  },
  {
    "course_name": "Probability and Statistics in Data Science",
    "skill_name": "Statistics",
    "difficulty": "Intermediate",
    "platform": "edX",
    "duration": "10 Weeks",
    "course_url": "https://www.edx.org/learn/statistics/university-of-california-san-diego-probability-and-statistics-in-data-science-using-python",
    "description": "Learn mathematical theory behind machine learning, hypothesis testing, random variables, and estimation.",
    "rating": 4.7
  },
  {
    "course_name": "Soft Skills for Workplace Success",
    "skill_name": "Communication",
    "difficulty": "Beginner",
    "platform": "NPTEL",
    "duration": "8 Weeks",
    "course_url": "https://nptel.ac.in/courses/109104031",
    "description": "Enhance interpersonal communication, team dynamics, presentation finesse, and emotional intelligence.",
    "rating": 4.6
  },
  {
    "course_name": "C++ Programming: From Beginner to Beyond",
    "skill_name": "C++",
    "difficulty": "Beginner",
    "platform": "Udemy",
    "duration": "40 Hours",
    "course_url": "https://www.udemy.com/course/beginning-c-plus-plus-programming/",
    "description": "Obtain modern C++ theory and practical object-oriented programming skills. Master pointers, templates, and STL.",
    "rating": 4.7
  },
  {
    "course_name": "The Complete JavaScript Course: From Zero to Expert",
    "skill_name": "JavaScript",
    "difficulty": "Beginner",
    "platform": "Udemy",
    "duration": "68 Hours",
    "course_url": "https://www.udemy.com/course/the-complete-javascript-course/",
    "description": "The modern JavaScript course for everyone. Master JavaScript with projects, challenges, ES6+, OOP, and asynchronous programming.",
    "rating": 4.8
  },
  {
    "course_name": "Understanding TypeScript - 2026 Edition",
    "skill_name": "TypeScript",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "15 Hours",
    "course_url": "https://www.udemy.com/course/understanding-typescript/",
    "description": "Boost your JavaScript projects with TypeScript. Learn types, interfaces, generics, decorators, and modern tooling.",
    "rating": 4.8
  },
  {
    "course_name": "Go: The Complete Developer Guide (Golang)",
    "skill_name": "Go",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "10 Hours",
    "course_url": "https://www.udemy.com/course/go-the-complete-developers-guide/",
    "description": "Master the fundamentals and advanced features of the Go programming language including goroutines and channels.",
    "rating": 4.7
  },
  {
    "course_name": "Ultimate Rust Crash Course",
    "skill_name": "Rust",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "6 Hours",
    "course_url": "https://www.udemy.com/course/ultimate-rust-crash-course/",
    "description": "Fast-paced, practical guide to Rust programming. Understand memory safety, ownership, borrowing, and concurrency.",
    "rating": 4.8
  },
  {
    "course_name": "Responsive Web Design Certification",
    "skill_name": "HTML",
    "difficulty": "Beginner",
    "platform": "freeCodeCamp",
    "duration": "300 Hours",
    "course_url": "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
    "description": "Learn modern HTML5 semantic elements and CSS flexbox, grid, and media queries to build beautiful responsive sites.",
    "rating": 4.9
  },
  {
    "course_name": "CSS - The Complete Guide (incl. Flexbox, Grid & Sass)",
    "skill_name": "CSS",
    "difficulty": "Beginner",
    "platform": "Udemy",
    "duration": "23 Hours",
    "course_url": "https://www.udemy.com/course/css-the-complete-guide-incl-flexbox-grid-sass/",
    "description": "Master CSS from basic selectors to advanced animations, layouts, responsive design, and CSS architecture.",
    "rating": 4.7
  },
  {
    "course_name": "Node.js, Express, MongoDB & More: The Complete Bootcamp",
    "skill_name": "Node.js",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "42 Hours",
    "course_url": "https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/",
    "description": "Master Node by building a fast, scalable, RESTful API backend with Express, Mongoose, and JWT authentication.",
    "rating": 4.8
  },
  {
    "course_name": "Express.js and Node.js Fundamentals",
    "skill_name": "Express.js",
    "difficulty": "Beginner",
    "platform": "YouTube",
    "duration": "8 Hours",
    "course_url": "https://www.youtube.com/watch?v=Oe421EPjeBE",
    "description": "Hands-on introduction to creating servers, handling routing, middleware, RESTful API design, and JSON payloads.",
    "rating": 4.7
  },
  {
    "course_name": "Next.js 14 & React - The Complete Guide",
    "skill_name": "Next.js",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "32 Hours",
    "course_url": "https://www.udemy.com/course/nextjs-react-the-complete-guide/",
    "description": "Learn Next.js from the ground up: App Router, Server Components, Server Actions, SSR, SSG, and full-stack deployment.",
    "rating": 4.8
  },
  {
    "course_name": "Tailwind CSS From Scratch | Learn By Building Projects",
    "skill_name": "Tailwind CSS",
    "difficulty": "Beginner",
    "platform": "YouTube",
    "duration": "4 Hours",
    "course_url": "https://www.youtube.com/watch?v=dFgzHOX84xQ",
    "description": "Build modern responsive UIs with utility classes, theme customization, responsive breakpoints, and dark mode.",
    "rating": 4.8
  },
  {
    "course_name": "Vue - The Complete Guide (incl. Router & Composition API)",
    "skill_name": "Vue.js",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "31 Hours",
    "course_url": "https://www.udemy.com/course/vuejs-2-the-complete-guide/",
    "description": "Build reactive web applications using Vue 3, Composition API, Pinia, Vue Router, and modern best practices.",
    "rating": 4.7
  },
  {
    "course_name": "REST APIs with Flask and Python",
    "skill_name": "REST APIs",
    "difficulty": "Beginner",
    "platform": "Udemy",
    "duration": "17 Hours",
    "course_url": "https://www.udemy.com/course/rest-api-flask-and-python/",
    "description": "Build professional REST APIs with Python, Flask, Docker, and SQLAlchemy. Handle authentications and deployments.",
    "rating": 4.7
  },
  {
    "course_name": "GraphQL with React: The Complete Developers Guide",
    "skill_name": "GraphQL",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "13 Hours",
    "course_url": "https://www.udemy.com/course/graphql-with-react-course/",
    "description": "Learn and master GraphQL by building real web apps with React, Apollo Client, and Node.js backend schemas.",
    "rating": 4.6
  },
  {
    "course_name": "MongoDB - The Complete Developers Guide",
    "skill_name": "MongoDB",
    "difficulty": "Beginner",
    "platform": "Coursera",
    "duration": "17 Hours",
    "course_url": "https://www.coursera.org/learn/introduction-to-mongodb",
    "description": "Master MongoDB for web and mobile apps. Learn CRUD operations, aggregation pipelines, schema validation, and indexing.",
    "rating": 4.8
  },
  {
    "course_name": "The Complete SQL & PostgreSQL Bootcamp",
    "skill_name": "PostgreSQL",
    "difficulty": "Beginner",
    "platform": "Udemy",
    "duration": "22 Hours",
    "course_url": "https://www.udemy.com/course/the-complete-python-postgresql-developer-course/",
    "description": "Become an expert at SQL and PostgreSQL. Master database design, complex joins, stored procedures, and triggers.",
    "rating": 4.7
  },
  {
    "course_name": "AI for Everyone by Andrew Ng",
    "skill_name": "Artificial Intelligence",
    "difficulty": "Beginner",
    "platform": "Coursera",
    "duration": "4 Weeks (2 hrs/week)",
    "course_url": "https://www.coursera.org/learn/ai-for-everyone",
    "description": "Learn what AI is, how to spot opportunities to apply AI to problems in your organization, and navigate ethical issues.",
    "rating": 4.9
  },
  {
    "course_name": "Data Analysis with Pandas and Python",
    "skill_name": "Pandas",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "20 Hours",
    "course_url": "https://www.udemy.com/course/data-analysis-with-pandas/",
    "description": "Master data analysis, manipulation, aggregation, and timeseries with the powerful Python Pandas library.",
    "rating": 4.8
  },
  {
    "course_name": "NumPy for Data Science and Machine Learning",
    "skill_name": "NumPy",
    "difficulty": "Beginner",
    "platform": "freeCodeCamp",
    "duration": "5 Hours",
    "course_url": "https://www.freecodecamp.org/news/numpy-tutorial-data-science/",
    "description": "Understand multi-dimensional arrays, vectorization, linear algebra operations, and broadcasting for scientific computing.",
    "rating": 4.8
  },
  {
    "course_name": "Machine Learning with Python and Scikit-Learn",
    "skill_name": "Scikit-Learn",
    "difficulty": "Intermediate",
    "platform": "freeCodeCamp",
    "duration": "18 Hours",
    "course_url": "https://www.freecodecamp.org/news/machine-learning-with-python-and-scikit-learn/",
    "description": "Build predictive regression, classification, clustering, and dimension reduction models with clean Python code.",
    "rating": 4.8
  },
  {
    "course_name": "DeepLearning.AI TensorFlow Developer Professional Certificate",
    "skill_name": "TensorFlow",
    "difficulty": "Intermediate",
    "platform": "Coursera",
    "duration": "4 Months (5 hrs/week)",
    "course_url": "https://www.coursera.org/professional-certificates/tensorflow-in-practice",
    "description": "Learn how to build and train neural networks using TensorFlow to solve computer vision and NLP challenges.",
    "rating": 4.8
  },
  {
    "course_name": "PyTorch for Deep Learning Bootcamp",
    "skill_name": "PyTorch",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "25 Hours",
    "course_url": "https://www.udemy.com/course/pytorch-for-deep-learning/",
    "description": "Learn PyTorch from scratch. Build computer vision, NLP, and transfer learning architectures step-by-step.",
    "rating": 4.8
  },
  {
    "course_name": "Data Visualization with Python: Matplotlib & Seaborn",
    "skill_name": "Data Visualization",
    "difficulty": "Beginner",
    "platform": "Coursera",
    "duration": "14 Hours",
    "course_url": "https://www.coursera.org/learn/python-for-data-visualization",
    "description": "Create informative and compelling visualizations using Matplotlib, Seaborn, and interactive Plotly dashboards.",
    "rating": 4.7
  },
  {
    "course_name": "Natural Language Processing Specialization",
    "skill_name": "NLP",
    "difficulty": "Advanced",
    "platform": "Coursera",
    "duration": "4 Months (6 hrs/week)",
    "course_url": "https://www.coursera.org/specializations/natural-language-processing",
    "description": "Build NLP applications using Transformers, Attention mechanisms, Word2Vec, Sentiment analysis, and translation.",
    "rating": 4.8
  },
  {
    "course_name": "Computer Vision Basics and Applications",
    "skill_name": "Computer Vision",
    "difficulty": "Intermediate",
    "platform": "edX",
    "duration": "6 Weeks (4 hrs/week)",
    "course_url": "https://www.edx.org/course/computer-vision-basics",
    "description": "Explore image processing, feature detection, CNNs, image segmentation, and object detection with OpenCV.",
    "rating": 4.7
  },
  {
    "course_name": "AWS Certified Solutions Architect - Associate 2026",
    "skill_name": "AWS",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "27 Hours",
    "course_url": "https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/",
    "description": "Pass the AWS Certified Solutions Architect exam. Master S3, EC2, Lambda, VPC, IAM, DynamoDB, and CloudFront.",
    "rating": 4.9
  },
  {
    "course_name": "Certified Kubernetes Administrator (CKA) with Practice Tests",
    "skill_name": "Kubernetes",
    "difficulty": "Advanced",
    "platform": "Udemy",
    "duration": "22 Hours",
    "course_url": "https://www.udemy.com/course/certified-kubernetes-administrator-with-practice-tests/",
    "description": "Master container orchestration with Kubernetes: Pods, Deployments, Services, Ingress, and cluster troubleshooting.",
    "rating": 4.9
  },
  {
    "course_name": "Linux Command Line Basics for Beginners",
    "skill_name": "Linux",
    "difficulty": "Beginner",
    "platform": "YouTube",
    "duration": "5 Hours",
    "course_url": "https://www.youtube.com/watch?v=ZtqBQ68cfJc",
    "description": "Learn essential bash commands, file permissions, pipes, process monitoring, and shell scripting.",
    "rating": 4.8
  },
  {
    "course_name": "Git and GitHub - The Complete Guide to Version Control",
    "skill_name": "Git",
    "difficulty": "Beginner",
    "platform": "Udemy",
    "duration": "10 Hours",
    "course_url": "https://www.udemy.com/course/git-and-github-bootcamp/",
    "description": "Master Git branches, rebasing, merge conflicts, pull requests, and professional GitHub collaboration workflows.",
    "rating": 4.8
  },
  {
    "course_name": "CI/CD Pipelines with GitHub Actions",
    "skill_name": "CI/CD",
    "difficulty": "Intermediate",
    "platform": "freeCodeCamp",
    "duration": "4 Hours",
    "course_url": "https://www.freecodecamp.org/news/build-ci-cd-pipelines-with-github-actions/",
    "description": "Automate testing, linting, building, and deploying web applications to production servers with GitHub Actions.",
    "rating": 4.8
  },
  {
    "course_name": "Network Security Fundamentals & Defense",
    "skill_name": "Network Security",
    "difficulty": "Intermediate",
    "platform": "Coursera",
    "duration": "5 Weeks",
    "course_url": "https://www.coursera.org/learn/network-security-basics",
    "description": "Understand firewalls, intrusion detection, packet analysis with Wireshark, VPNs, and secure network architecture.",
    "rating": 4.7
  },
  {
    "course_name": "Applied Cryptography Specialization",
    "skill_name": "Cryptography",
    "difficulty": "Advanced",
    "platform": "Coursera",
    "duration": "3 Months",
    "course_url": "https://www.coursera.org/specializations/applied-cryptography",
    "description": "Master symmetric and asymmetric encryption, RSA, elliptic curve cryptography, hashing, and TLS handshakes.",
    "rating": 4.8
  },
  {
    "course_name": "Practical Ethical Hacking - The Complete Course",
    "skill_name": "Ethical Hacking",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "25 Hours",
    "course_url": "https://www.udemy.com/course/practical-ethical-hacking/",
    "description": "Learn hands-on penetration testing, web application vulnerabilities (OWASP Top 10), and privilege escalation.",
    "rating": 4.8
  },
  {
    "course_name": "Mobile App Development with Flutter & Dart",
    "skill_name": "Flutter",
    "difficulty": "Beginner",
    "platform": "Udemy",
    "duration": "30 Hours",
    "course_url": "https://www.udemy.com/course/flutter-bootcamp-with-dart/",
    "description": "Build native iOS and Android apps with a single Dart codebase. Master state management and modern Flutter widgets.",
    "rating": 4.8
  },
  {
    "course_name": "React Native - The Practical Guide 2026",
    "skill_name": "React Native",
    "difficulty": "Intermediate",
    "platform": "Udemy",
    "duration": "28 Hours",
    "course_url": "https://www.udemy.com/course/react-native-the-practical-guide/",
    "description": "Use React and JavaScript to build real cross-platform mobile apps for iOS and Android with Expo and native modules.",
    "rating": 4.7
  },
  {
    "course_name": "Figma UI/UX Design from Beginner to Pro",
    "skill_name": "Figma",
    "difficulty": "Beginner",
    "platform": "YouTube",
    "duration": "7 Hours",
    "course_url": "https://www.youtube.com/watch?v=c9Wg6Cb_YlU",
    "description": "Learn wireframing, component design systems, auto layout, interactive prototyping, and design handoff in Figma.",
    "rating": 4.9
  },
  {
    "course_name": "User Experience (UX) Design Fundamentals",
    "skill_name": "Wireframing",
    "difficulty": "Beginner",
    "platform": "edX",
    "duration": "4 Weeks",
    "course_url": "https://www.edx.org/course/user-experience-ux-design",
    "description": "Learn user research methods, persona creation, wireframing, usability testing, and intuitive interface layouts.",
    "rating": 4.7
  },
  {
    "course_name": "Effective Leadership and Team Management",
    "skill_name": "Leadership",
    "difficulty": "Intermediate",
    "platform": "Coursera",
    "duration": "4 Weeks",
    "course_url": "https://www.coursera.org/learn/effective-leadership",
    "description": "Develop executive presence, empower multidisciplinary teams, give constructive feedback, and guide project delivery.",
    "rating": 4.8
  },
  {
    "course_name": "Creative Problem Solving and Decision Making",
    "skill_name": "Problem Solving",
    "difficulty": "Beginner",
    "platform": "Coursera",
    "duration": "3 Weeks",
    "course_url": "https://www.coursera.org/learn/problem-solving",
    "description": "Sharpen analytical thinking, apply divergent and convergent reasoning, and overcome complex technical hurdles.",
    "rating": 4.7
  },
  {
    "course_name": "Teamwork Skills: Working Effectively in Groups",
    "skill_name": "Teamwork",
    "difficulty": "Beginner",
    "platform": "edX",
    "duration": "3 Weeks",
    "course_url": "https://www.edx.org/course/teamwork-skills",
    "description": "Learn emotional intelligence, active listening, conflict resolution, and collaborative project planning.",
    "rating": 4.6
  },
  {
    "course_name": "Mastering Critical Thinking and Strategic Analysis",
    "skill_name": "Critical Thinking",
    "difficulty": "Intermediate",
    "platform": "NPTEL",
    "duration": "8 Weeks",
    "course_url": "https://nptel.ac.in/courses/109104107",
    "description": "Learn logical argumentation, cognitive bias recognition, and structured problem decomposition for engineering careers.",
    "rating": 4.7
  }
];

export const INITIAL_PROJECTS = [
  // Beginner Projects
  {
    project_name: 'Personal Developer Portfolio Website',
    description: 'Build a responsive personal developer portfolio showcasing your projects, technical skills, resume download, and interactive contact form.',
    difficulty: 'Beginner',
    required_skills: ['HTML', 'CSS', 'JavaScript'],
    tech_stack: ['HTML5', 'Tailwind CSS', 'Vanilla JS', 'GitHub Pages'],
    expected_outcome: 'A live, mobile-optimized personal website hosted on GitHub Pages demonstrating responsive web mastery.',
    estimated_hours: 15
  },
  {
    project_name: 'Interactive Calculator & Unit Converter',
    description: 'Develop a clean, multi-mode calculator with scientific operations, history logging, and unit conversion (currency, temperature, length).',
    difficulty: 'Beginner',
    required_skills: ['JavaScript', 'HTML', 'CSS'],
    tech_stack: ['React or Vanilla JS', 'CSS Grid', 'LocalStorage API'],
    expected_outcome: 'An intuitive single-page tool capable of evaluating expressions with error handling and keyboard support.',
    estimated_hours: 12
  },
  {
    project_name: 'Student Record Management System',
    description: 'Create a console or GUI database application allowing administrators to add, view, update, calculate GPA, and delete student academic records.',
    difficulty: 'Beginner',
    required_skills: ['Python', 'SQL'],
    tech_stack: ['Python', 'SQLite3', 'Tkinter or CLI'],
    expected_outcome: 'A structured database CRUD application implementing parameterized SQL queries and basic schema validation.',
    estimated_hours: 18
  },
  {
    project_name: 'Real-Time Weather Forecast Application',
    description: 'Connect to OpenWeatherMap REST API to retrieve real-time weather metrics, 5-day forecasts, search autocomplete, and dynamic climate animations.',
    difficulty: 'Beginner',
    required_skills: ['JavaScript', 'REST APIs', 'CSS'],
    tech_stack: ['React', 'Fetch API', 'Tailwind CSS', 'OpenWeatherMap API'],
    expected_outcome: 'A polished weather app handling asynchronous states (loading, errors, empty results) with geolocation.',
    estimated_hours: 20
  },

  // Intermediate Projects
  {
    project_name: 'Full-Stack E-Commerce Platform',
    description: 'Architect a full-fledged online store featuring product catalog filters, shopping cart persistence, secure Stripe payment checkout, and order history.',
    difficulty: 'Intermediate',
    required_skills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    tech_stack: ['React', 'Tailwind CSS', 'Node.js/Express', 'MongoDB/Mongoose', 'Stripe API'],
    expected_outcome: 'A complete full-stack web application with user authentication, cart management, and payment processing.',
    estimated_hours: 45
  },
  {
    project_name: 'Student Academic Performance Analytics Dashboard',
    description: 'Conduct exploratory data analysis on student grade distributions, attendance records, and socioeconomic indicators. Create interactive charts and correlation heatmaps.',
    difficulty: 'Intermediate',
    required_skills: ['Python', 'Pandas', 'Data Visualization', 'SQL'],
    tech_stack: ['Python', 'Pandas', 'Seaborn', 'Plotly / Streamlit', 'Jupyter'],
    expected_outcome: 'An interactive analytical dashboard highlighting academic attrition risks and key factors driving top grades.',
    estimated_hours: 30
  },
  {
    project_name: 'Real-Time Collaborative Task Kanban Board',
    description: 'Build a Trello-style productivity board with drag-and-drop columns, task assignment, deadline alerts, and live WebSocket synchronizations.',
    difficulty: 'Intermediate',
    required_skills: ['React', 'TypeScript', 'Node.js', 'REST APIs'],
    tech_stack: ['React', 'TypeScript', 'Tailwind CSS', 'Socket.io', 'Express'],
    expected_outcome: 'A real-time collaborative board where multi-user updates propagate instantly across connected browser tabs.',
    estimated_hours: 35
  },
  {
    project_name: 'Exploratory Housing Price Prediction Engine',
    description: 'Clean real estate datasets, engineer spatial features, handle missing data, and train multiple regression models (Linear, Random Forest, XGBoost) to predict home values.',
    difficulty: 'Intermediate',
    required_skills: ['Python', 'Statistics', 'Machine Learning', 'Pandas'],
    tech_stack: ['Python', 'Scikit-Learn', 'Pandas', 'Matplotlib'],
    expected_outcome: 'A documented Jupyter notebook and trained model artifact achieving high R2 score with detailed residual analysis.',
    estimated_hours: 35
  },

  // Advanced Projects
  {
    project_name: 'AI-Powered Intelligent Resume Screener & Skill Matcher',
    description: 'Develop an automated NLP pipeline that parses PDF resumes, extracts skill entities, computes vector cosine similarity against job descriptions, and explains skill gaps.',
    difficulty: 'Advanced',
    required_skills: ['Python', 'Machine Learning', 'NLP', 'Data Science'],
    tech_stack: ['Python', 'spaCy / HuggingFace', 'FastAPI', 'React', 'Sentence-Transformers'],
    expected_outcome: 'A production-grade microservice that ranks applicants with granular keyword match scores and missing skill breakdowns.',
    estimated_hours: 60
  },
  {
    project_name: 'Multi-Modal Collaborative Recommendation Engine',
    description: 'Build a hybrid recommendation system combining matrix factorization (collaborative filtering) and content-based embedding matching to suggest learning paths.',
    difficulty: 'Advanced',
    required_skills: ['Python', 'Machine Learning', 'Deep Learning', 'SQL'],
    tech_stack: ['PyTorch / Scikit-Learn', 'FastAPI', 'Redis', 'PostgreSQL'],
    expected_outcome: 'A scalable recommendation engine with benchmarked RMSE, cold-start handling, and real-time inference latency under 50ms.',
    estimated_hours: 65
  },
  {
    project_name: 'Cloud-Native Containerized Microservices on Kubernetes',
    description: 'Decompose a monolithic application into isolated auth, catalog, and analytics microservices orchestrated via Docker Compose and Kubernetes manifests.',
    difficulty: 'Advanced',
    required_skills: ['Docker', 'Kubernetes', 'Cloud Computing', 'CI/CD'],
    tech_stack: ['Docker', 'Kubernetes', 'AWS EKS', 'GitHub Actions', 'Prometheus'],
    expected_outcome: 'A resilient zero-downtime rolling update deployment with automated health checks, ingress routing, and observability.',
    estimated_hours: 70
  }
];

export const ASSESSMENT_QUESTIONS = [
  // Programming & CS Foundations
  {
    id: 'q1',
    category: 'Programming Knowledge',
    skill_tested: 'Python',
    question: 'In Python, what is the time complexity of searching for a key in a standard dictionary on average?',
    options: ['O(n)', 'O(1)', 'O(log n)', 'O(n^2)'],
    correct_option: 1,
    explanation: 'Python dictionaries are implemented using hash tables, giving average case O(1) constant time lookup.'
  },
  {
    id: 'q2',
    category: 'Programming Knowledge',
    skill_tested: 'Java',
    question: 'Which of the following principles ensures that a subclass can substitute for its parent class without altering program correctness?',
    options: ['Open-Closed Principle', 'Liskov Substitution Principle', 'Interface Segregation', 'Single Responsibility'],
    correct_option: 1,
    explanation: 'The Liskov Substitution Principle (L in SOLID) states that objects of a superclass should be replaceable with objects of a subclass without affecting application behavior.'
  },
  {
    id: 'q3',
    category: 'Technical Skills',
    skill_tested: 'SQL',
    question: 'Which SQL clause is used to filter records based on aggregated results calculated by a GROUP BY statement?',
    options: ['WHERE', 'ORDER BY', 'HAVING', 'FILTER'],
    correct_option: 2,
    explanation: 'The HAVING clause was added to SQL because the WHERE keyword cannot be used with aggregate functions.'
  },
  {
    id: 'q4',
    category: 'Technical Skills',
    skill_tested: 'Data Science',
    question: 'In Pandas, which function is used to convert categorical variables into dummy/indicator 0 and 1 columns?',
    options: ['pd.melt()', 'pd.get_dummies()', 'pd.pivot_table()', 'pd.factorize()'],
    correct_option: 1,
    explanation: 'pd.get_dummies() converts categorical variables into dummy/one-hot encoded columns for machine learning preparation.'
  },
  {
    id: 'q5',
    category: 'Technical Skills',
    skill_tested: 'Machine Learning',
    question: 'Which metric is best suited for evaluating a classification model trained on a heavily imbalanced dataset (e.g. 99% negative, 1% positive)?',
    options: ['Accuracy', 'ROC-AUC / Precision-Recall F1-Score', 'Mean Squared Error', 'R-squared'],
    correct_option: 1,
    explanation: 'Accuracy is misleading on imbalanced sets; Precision, Recall, and F1-score evaluate minority class detection accurately.'
  },
  {
    id: 'q6',
    category: 'Logical Thinking',
    skill_tested: 'Problem Solving',
    question: 'You have an array of integers from 1 to N with exactly one number missing. What is the optimal mathematical approach to find the missing number in O(1) space?',
    options: ['Sort the array and scan linearly', 'Compute N*(N+1)/2 and subtract the array sum', 'Insert into a Hash Set', 'Use nested loops'],
    correct_option: 1,
    explanation: 'The sum of consecutive numbers from 1 to N is N*(N+1)/2. Subtracting the actual sum yields the missing integer in O(N) time and O(1) extra space.'
  },
  {
    id: 'q7',
    category: 'Technical Skills',
    skill_tested: 'Web Development',
    question: 'In React, what is the primary benefit of supplying stable unique keys to items rendered inside a dynamic list?',
    options: [
      'It formats the CSS layout automatically',
      'It allows React Virtual DOM to efficiently identify which items changed, were added, or were removed',
      'It binds click events automatically',
      'It converts items to TypeScript types'
    ],
    correct_option: 1,
    explanation: 'Keys help React identify which items have changed, are added, or are removed, preventing unnecessary DOM re-renders.'
  },
  {
    id: 'q8',
    category: 'Logical Thinking',
    skill_tested: 'Critical Thinking',
    question: 'If 5 machines take 5 minutes to make 5 widgets, how many minutes will 100 machines take to make 100 widgets at the exact same rate?',
    options: ['100 minutes', '20 minutes', '5 minutes', '1 minute'],
    correct_option: 2,
    explanation: 'One machine takes 5 minutes to make one widget. Therefore, 100 machines working in parallel take 5 minutes to make 100 widgets.'
  },
  {
    id: 'q9',
    category: 'Technical Skills',
    skill_tested: 'Git',
    question: 'Which Git command combines changes from one branch into another without creating a distinct merge commit?',
    options: ['git merge --no-ff', 'git rebase', 'git checkout', 'git stash'],
    correct_option: 1,
    explanation: 'git rebase reapplies commits on top of another base tip, creating a linear project history without merge commits.'
  },
  {
    id: 'q10',
    category: 'Communication',
    skill_tested: 'Communication',
    question: 'When presenting complex technical findings or machine learning model results to non-technical business stakeholders, what is the most effective strategy?',
    options: [
      'Walk through the complete raw Python code and hyperparameters line-by-line',
      'Focus on business impacts, ROI, actionable insights, and intuitive visual charts, avoiding unnecessary jargon',
      'Refuse to answer questions until the final slide',
      'Use dense mathematical formulas to establish credibility'
    ],
    correct_option: 1,
    explanation: 'Effective technical communicators translate technical mechanics into business outcomes, metrics, and visual narratives.'
  },
  {
    id: 'q11',
    category: 'Technical Skills',
    skill_tested: 'Cloud Computing',
    question: 'Which cloud computing service model provides virtualized computing resources over the internet, giving users control over OS and runtime?',
    options: ['SaaS (Software as a Service)', 'PaaS (Platform as a Service)', 'IaaS (Infrastructure as a Service)', 'FaaS (Function as a Service)'],
    correct_option: 2,
    explanation: 'IaaS (like AWS EC2) provides fundamental compute, storage, and networking hardware virtualization where users manage the operating system.'
  },
  {
    id: 'q12',
    category: 'Problem Solving',
    skill_tested: 'Problem Solving',
    question: 'A production server experiences high memory consumption and sudden crashes under load. What should be your first diagnostic action?',
    options: [
      'Immediately restart the machine and hope it resolves',
      'Inspect application logs, monitor process memory usage with profiling tools, and look for unbounded buffers or memory leaks',
      'Delete the database',
      'Rewrite the entire application in another language'
    ],
    correct_option: 1,
    explanation: 'Systematic troubleshooting requires inspecting logs and memory heap metrics to isolate memory leaks before making changes.'
  }
];

export async function seedDatabase() {
  console.log('--- Starting Database Seeding ---');

  // Seed Skills
  const existingSkills = db.find('skills');
  if (existingSkills.length === 0) {
    console.log('Seeding skills...');
    INITIAL_SKILLS.forEach((s) => db.insert('skills', s));
  }

  // Seed Courses
  const existingCourses = db.find('courses');
  if (existingCourses.length === 0) {
    console.log('Seeding courses...');
    INITIAL_COURSES.forEach((c) => db.insert('courses', c));
  }

  // Seed Projects
  const existingProjects = db.find('projects');
  if (existingProjects.length === 0) {
    console.log('Seeding projects...');
    INITIAL_PROJECTS.forEach((p) => db.insert('projects', p));
  }

  // Seed Sample Student "Rahul"
  const existingRahul = db.findOne('users', (u) => u.email === 'rahul@example.com');
  let rahulUserId = existingRahul ? existingRahul.id : null;

  if (!existingRahul) {
    console.log('Seeding sample student Rahul...');
    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync('Password123!', salt);

    const rahul = db.insert('users', {
      full_name: 'Rahul Sharma',
      email: 'rahul@example.com',
      password_hash: passwordHash
    });
    rahulUserId = rahul.id;

    // Student profile
    db.insert('student_profiles', {
      user_id: rahulUserId,
      college_name: 'National Institute of Technology',
      department: 'Computer Science',
      semester: '5th Semester',
      degree: 'B.Tech',
      branch: 'Computer Science & Engineering',
      cgpa: 8.2,
      graduation_year: 2027,
      location: 'Bangalore, India',
      phone: '+91 98765 43210',
      academic_strengths: 'Algorithms, Database Management, Python Scripting',
      areas_improvement: 'Advanced Statistics, Deep Learning, Cloud Architecture',
      interests: ['Artificial Intelligence', 'Data Science', 'Machine Learning'],
      career_goals: ['Data Scientist']
    });

    // Technical skills for Rahul
    const rahulSkills = [
      { name: 'Python', level: 'Intermediate' },
      { name: 'Java', level: 'Beginner' },
      { name: 'SQL', level: 'Intermediate' },
      { name: 'HTML', level: 'Intermediate' },
      { name: 'CSS', level: 'Intermediate' }
    ];

    rahulSkills.forEach((item) => {
      const skillRecord = db.findOne('skills', (s) => s.skill_name.toLowerCase() === item.name.toLowerCase());
      db.insert('student_skills', {
        user_id: rahulUserId,
        skill_id: skillRecord ? skillRecord.id : null,
        skill_name: item.name,
        proficiency_level: item.level
      });
    });

    // Soft skills for Rahul
    const softSkills = ['Communication', 'Teamwork', 'Problem Solving'];
    softSkills.forEach((name) => {
      const skillRecord = db.findOne('skills', (s) => s.skill_name.toLowerCase() === name.toLowerCase());
      db.insert('student_skills', {
        user_id: rahulUserId,
        skill_id: skillRecord ? skillRecord.id : null,
        skill_name: name,
        proficiency_level: 'Intermediate'
      });
    });

    // Sample Assessment for Rahul
    db.insert('assessments', {
      user_id: rahulUserId,
      score: 83,
      total_questions: 12,
      correct_answers: 10,
      category_scores: {
        'Programming Knowledge': 100,
        'Technical Skills': 80,
        'Logical Thinking': 100,
        'Problem Solving': 75,
        'Communication': 75
      },
      strong_skills: ['Python', 'SQL', 'Logical Thinking'],
      weak_skills: ['Statistics', 'Machine Learning', 'Deep Learning'],
      recommended_skills: ['Statistics', 'Machine Learning', 'Pandas', 'Data Visualization'],
      assessment_date: new Date().toISOString()
    });

    // Learning Progress records
    db.insert('learning_progress', {
      user_id: rahulUserId,
      item_type: 'course',
      item_id: 'cour_python',
      item_title: 'Python for Everybody Specialization',
      status: 'completed',
      progress_percentage: 100
    });

    db.insert('learning_progress', {
      user_id: rahulUserId,
      item_type: 'course',
      item_id: 'cour_sql',
      item_title: 'The Complete SQL Bootcamp',
      status: 'in_progress',
      progress_percentage: 60
    });

    db.insert('learning_progress', {
      user_id: rahulUserId,
      item_type: 'project',
      item_id: 'proj_portfolio',
      item_title: 'Personal Developer Portfolio Website',
      status: 'completed',
      progress_percentage: 100
    });

    db.insert('learning_progress', {
      user_id: rahulUserId,
      item_type: 'project',
      item_id: 'proj_student_mgmt',
      item_title: 'Student Record Management System',
      status: 'completed',
      progress_percentage: 100
    });
  }

  console.log('--- Database Seeding Complete ---');
}
