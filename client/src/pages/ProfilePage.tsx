import React, { useState, useEffect } from 'react';
import {
  User,
  School,
  BookOpen,
  Award,
  Sparkles,
  Save,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Heart,
  Tag,
  ChevronDown,
  Search,
  X
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { StudentSkill, ProficiencyLevel, SkillCatalogItem } from '../types';

const MultiSelectDropdown: React.FC<{
  label: string;
  value: string[];
  options: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}> = ({ label, value, options, onChange, placeholder = 'Select' }) => {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen(!open);

  const handleOption = (opt: string, checked: boolean) => {
    if (checked) {
      if (!value.includes(opt)) onChange([...value, opt]);
    } else {
      onChange(value.filter((v) => v !== opt));
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (open && e.target instanceof Node && !(e.target as Node).isConnected) return;
    };
    document.addEventListener('mousedown', handleClickOutside as any);
    return () => document.removeEventListener('mousedown', handleClickOutside as any);
  }, [open]);

  return (
    <div className="relative w-full">
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
        {label}
      </label>
      <div
        onClick={toggle}
        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none cursor-pointer flex items-center justify-between transition-all"
      >
        <div className="flex-1 overflow-hidden truncate">
          {value.length > 0 ? (
            <span className="text-gray-900 dark:text-white">{value.join(', ')}</span>
          ) : (
            <span className="text-slate-500">{placeholder}</span>
          )}
        </div>
        <ChevronDown
          className={`w-4 h-4 ${open ? 'rotate-180' : ''} transition-transform text-slate-400`}
        />
      </div>

      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute z-50 w-full mt-1 max-h-64 overflow-y-auto border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-xl shadow-lg"
        >
          <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 px-2 py-1 text-xs outline-none bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
            />
          </div>
          <div className="max-h-48 overflow-y-auto py-1">
            {options.map((opt) => (
              <label
                key={opt}
                onClick={(e) => {
                  e.stopPropagation();
                  handleOption(opt, !value.includes(opt));
                }}
                className="flex items-center px-3 py-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 select-none"
              >
                <input
                  type="checkbox"
                  checked={value.includes(opt)}
                  readOnly
                  className="mr-2 rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm text-slate-800 dark:text-slate-200 truncate">{opt}</span>
                {value.includes(opt) && (
                  <X className="w-3 h-3 ml-auto text-indigo-600" />
                )}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const ProfilePage: React.FC = () => {
  const { user, profile, refreshUser } = useAuth();

  // Tab state
  const [activeTab, setActiveTab] = useState<'personal' | 'academic' | 'skills' | 'interests'>('personal');

  // Form states
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [location, setLocation] = useState(profile?.location || '');
  const [collegeName, setCollegeName] = useState(profile?.college_name || '');
  const [department, setDepartment] = useState(profile?.department || 'Computer Science');
  const [semester, setSemester] = useState(profile?.semester || '1st Semester');
  const [degree, setDegree] = useState(profile?.degree || 'B.Tech');
  const [branch, setBranch] = useState(profile?.branch || 'Computer Science & Engineering');
  const [cgpa, setCgpa] = useState<number | string>(profile?.cgpa || '');
  const [graduationYear, setGraduationYear] = useState<number | string>(profile?.graduation_year || 2027);
  const [academicStrengths, setAcademicStrengths] = useState<string[]>(profile?.academic_strengths ? String(profile?.academic_strengths).split(',').map(s => s.trim()).filter(Boolean) : []);
  const [areasImprovement, setAreasImprovement] = useState<string[]>(profile?.areas_improvement ? String(profile?.areas_improvement).split(',').map(s => s.trim()).filter(Boolean) : []);

  // Skills state
  const [studentSkills, setStudentSkills] = useState<StudentSkill[]>([]);
  const [catalogSkills, setCatalogSkills] = useState<SkillCatalogItem[]>([]);
  const [customSkillName, setCustomSkillName] = useState('');
  const [customSkillLevel, setCustomSkillLevel] = useState<ProficiencyLevel>('Beginner');
  const [customSkillCategory, setCustomSkillCategory] = useState('Technical Skills');

  // Interests and Career Goals
  const [interests, setInterests] = useState<string[]>(profile?.interests || []);
  const [careerGoals, setCareerGoals] = useState<string[]>(profile?.career_goals || []);

  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    const loadProfileData = async () => {
      try {
        const res = await api.profile.get();
        if (res.profile) {
          setCollegeName(res.profile.college_name || '');
          setDepartment(res.profile.department || 'Computer Science');
          setSemester(res.profile.semester || '1st Semester');
          setDegree(res.profile.degree || 'B.Tech');
          setBranch(res.profile.branch || '');
          setCgpa(res.profile.cgpa || '');
          setGraduationYear(res.profile.graduation_year || 2027);
          setLocation(res.profile.location || '');
          setPhone(res.profile.phone || '');
          setAcademicStrengths(res.profile.academic_strengths ? String(res.profile.academic_strengths).split(',').map(s => s.trim()).filter(Boolean) : []);
          setAreasImprovement(res.profile.areas_improvement ? String(res.profile.areas_improvement).split(',').map(s => s.trim()).filter(Boolean) : []);
          setInterests(res.profile.interests || []);
          setCareerGoals(res.profile.career_goals || []);
        }
        if (res.user) {
          setFullName(res.user.full_name || '');
        }
        if (res.skills) {
          setStudentSkills(res.skills);
        }
        if (res.catalog_skills) {
          setCatalogSkills(res.catalog_skills);
        }
      } catch (err) {
        console.error('Failed to load profile:', err);
      }
    };
    loadProfileData();
  }, []);

  // Handle adding custom skill
  const handleAddSkill = () => {
    if (!customSkillName.trim()) return;
    const exists = studentSkills.some((s) => s.skill_name.toLowerCase() === customSkillName.trim().toLowerCase());
    if (exists) {
      setSaveError(`Skill "${customSkillName}" is already in your skills list.`);
      return;
    }

    const newSkill: StudentSkill = {
      skill_name: customSkillName.trim(),
      proficiency_level: customSkillLevel
    };

    setStudentSkills([...studentSkills, newSkill]);
    setCustomSkillName('');
    setSaveError(null);
  };

  // Handle removing a skill
  const handleRemoveSkill = (skillName: string) => {
    setStudentSkills(studentSkills.filter((s) => s.skill_name !== skillName));
  };

  // Handle updating proficiency level
  const handleUpdateProficiency = (skillName: string, level: ProficiencyLevel) => {
    setStudentSkills(
      studentSkills.map((s) => (s.skill_name === skillName ? { ...s, proficiency_level: level } : s))
    );
  };

  // Toggle Interest
  const toggleInterest = (item: string) => {
    if (interests.includes(item)) {
      setInterests(interests.filter((i) => i !== item));
    } else {
      setInterests([...interests, item]);
    }
  };

  // Toggle Career Goal
  const toggleCareerGoal = (goal: string) => {
    if (careerGoals.includes(goal)) {
      setCareerGoals(careerGoals.filter((g) => g !== goal));
    } else {
      setCareerGoals([...careerGoals, goal]);
    }
  };

  // Save full profile and skills
  const handleSaveAll = async () => {
    setSaving(true);
    setSaveSuccess(null);
    setSaveError(null);

    try {
      // 1. Update Profile details
      await api.profile.update({
        full_name: fullName,
        phone,
        location,
        college_name: collegeName,
        department,
        semester,
        degree,
        branch,
        cgpa: parseFloat(cgpa as string) || 0,
        graduation_year: parseInt(graduationYear as string) || 2027,
        academic_strengths: academicStrengths.join(', '),
        areas_improvement: areasImprovement.join(', '),
        interests,
        career_goals: careerGoals
      });

      // 2. Batch Save Student Skills
      await api.profile.batchSaveSkills(studentSkills);

      // 3. Trigger recalculation of recommendations so system is always synchronized
      await api.recommendations.get(true);

      await refreshUser();
      setSaveSuccess('Your profile and technical skills have been saved successfully! AI recommendations have been updated.');
    } catch (err: any) {
      setSaveError(err.message || 'Failed to update student profile.');
    } finally {
      setSaving(false);
    }
  };

  const INTEREST_OPTIONS = [
    'Web Development',
    'Data Science',
    'AI and ML',
    'Cybersecurity',
    'App Development',
    'Cloud Computing',
    'UI/UX Design',
    'DevOps'
  ];

  const CAREER_GOAL_OPTIONS = [
    'Data Scientist',
    'AI / Machine Learning Engineer',
    'Full Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'Data Analyst',
    'Cybersecurity Analyst',
    'Cloud & DevOps Engineer',
    'Mobile App Developer',
    'UI/UX Designer'
  ];

  const COLLEGE_OPTIONS = [
    'National Institute of Technology',
    'Indian Institute of Technology',
    'Delhi University',
    'BITS Pilani',
    'Vellore Institute of Technology',
    'SRM Institute of Science and Technology',
    'Manipal Academy of Higher Education',
    'Other'
  ];

  const DEGREE_OPTIONS = [
    'B.Tech / Bachelor',
    'B.E.',
    'B.Sc',
    'M.Tech / Master',
    'M.E.',
    'M.Sc',
    'PhD',
    'Diploma',
    'Other'
  ];

  const BRANCH_OPTIONS = [
    'Computer Science',
    'Computer Science & Engineering',
    'Information Technology',
    'Electronics & Communication Engineering',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Other'
  ];

  const CGPA_OPTIONS = [
    '6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0', '9.5', '10.0', 'Other'
  ];

  const GRADUATION_YEAR_OPTIONS = (() => {
    const now = new Date().getFullYear();
    const years: string[] = [];
    for (let y = now; y <= now + 6; y++) years.push(String(y));
    return years;
  })();

  const ACADEMIC_STRENGTHS_OPTIONS = [
    'Algorithms', 'DBMS', 'Problem Solving', 'Data Structures', 'Object-Oriented Programming',
    'Web Development', 'Database Management', 'Mathematics', 'Statistics', 'Machine Learning',
    'Cloud Computing', 'DevOps', 'Cybersecurity', 'Mobile Development', 'UI/UX Design',
    'Communication', 'Leadership', 'Teamwork', 'Critical Thinking', 'Time Management', 'Other'
  ];

  const AREAS_IMPROVEMENT_OPTIONS = [
    'Advanced Statistics', 'Machine Learning', 'Cloud Deployments', 'Data Structures',
    'Object-Oriented Programming', 'Web Development', 'Database Management', 'Mathematics',
    'Statistics', 'Machine Learning', 'Cloud Computing', 'DevOps', 'Cybersecurity',
    'Mobile Development', 'UI/UX Design', 'Communication', 'Leadership', 'Teamwork',
    'Critical Thinking', 'Time Management', 'Other'
  ];

  const SKILL_OPTIONS = [
    'Python', 'Java', 'C++', 'JavaScript', 'TypeScript', 'C#', 'Go', 'Ruby', 'Swift', 'Kotlin',
    'React', 'Angular', 'Vue.js', 'Node.js', 'Django', 'Flask', 'Spring Boot', 'Laravel',
    'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'SQL', 'MySQL', 'PostgreSQL', 'MongoDB',
    'Redis', 'Git', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Firebase',
    'Machine Learning', 'Deep Learning', 'Data Science', 'Data Analysis', 'Statistics',
    'PyTorch', 'TensorFlow', 'Pandas', 'NumPy', 'Scikit-learn', 'Tableau', 'Power BI',
    'Android', 'iOS', 'Flutter', 'React Native', 'SwiftUI',
    'UI/UX Design', 'Figma', 'Adobe XD', 'Photoshop', 'Illustrator',
    'Communication', 'Teamwork', 'Leadership', 'Problem Solving', 'Critical Thinking',
    'Time Management', 'Public Speaking', 'Project Management', 'Agile', 'Scrum',
    'Cybersecurity', 'Ethical Hacking', 'Network Security', 'Cloud Computing', 'DevOps',
    'Blockchain', 'AR/VR', 'Game Development', 'Unity', 'Unreal Engine',
    'Other'
  ];

  const SOFT_SKILLS_OPTIONS = [
    'Communication',
    'Leadership',
    'Problem Solving',
    'Teamwork',
    'Creativity',
    'Time Management',
    'Critical Thinking',
    'Adaptability'
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Student Profile Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Keep your academic background, technical proficiencies, and career goals up to date.
          </p>
        </div>

        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/20 active:scale-95 transition disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Profile'}</span>
        </button>
      </div>

      {/* Notifications */}
      {saveSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-600" />
          <span>{saveSuccess}</span>
        </div>
      )}

      {saveError && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-sm flex items-center gap-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-600" />
          <span>{saveError}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 space-x-2 sm:space-x-4 overflow-x-auto">
        {[
          { key: 'personal', label: 'Personal Information', icon: User },
          { key: 'academic', label: 'Academic Details', icon: School },
          { key: 'skills', label: 'Technical & Soft Skills', icon: Award },
          { key: 'interests', label: 'Interests & Goals', icon: Sparkles }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`flex items-center gap-2 py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
              activeTab === tab.key
                ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab 1: Personal Information */}
      {activeTab === 'personal' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
            Personal & Contact Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 text-slate-500 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Phone Number (optional)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Current Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Bangalore, India"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Academic Information */}
      {activeTab === 'academic' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
            Academic Background & Performance
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                College / University Name
              </label>
              <select
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="">Select college</option>
                {COLLEGE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Degree Program
              </label>
              <select
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="">Select degree</option>
                {DEGREE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Branch / Specialization
              </label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="">Select branch</option>
                {BRANCH_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Current Semester
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s} value={`${s}th Semester`}>{s}th Semester</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Current CGPA (out of 10.0) or Percentage
              </label>
              <select
                value={String(cgpa)}
                onChange={(e) => setCgpa(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="">Select CGPA</option>
                {CGPA_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Expected Graduation Year
              </label>
              <select
                value={String(graduationYear)}
                onChange={(e) => setGraduationYear(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="">Select year</option>
                {GRADUATION_YEAR_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div>
              <MultiSelectDropdown
                label="Academic Strengths"
                value={academicStrengths}
                options={ACADEMIC_STRENGTHS_OPTIONS}
                onChange={setAcademicStrengths}
                placeholder="Select strengths"
              />
            </div>

            <div className="sm:col-span-2">
              <MultiSelectDropdown
                label="Areas Needing Improvement"
                value={areasImprovement}
                options={AREAS_IMPROVEMENT_OPTIONS}
                onChange={setAreasImprovement}
                placeholder="Select areas"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Technical & Soft Skills */}
      {activeTab === 'skills' && (
        <div className="space-y-6">
          {/* Add custom skill bar */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Add New Technical or Soft Skill
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-6">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Skill Name
                </label>
                <select
                  value={customSkillName}
                  onChange={(e) => setCustomSkillName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value="">Select skill</option>
                  {SKILL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Proficiency Level
                </label>
                <select
                  value={customSkillLevel}
                  onChange={(e) => setCustomSkillLevel(e.target.value as ProficiencyLevel)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value="Beginner">Beginner (Foundations)</option>
                  <option value="Intermediate">Intermediate (Project Experience)</option>
                  <option value="Advanced">Advanced (Production Mastery)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 flex items-center justify-center gap-1.5 transition"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {/* Quick Catalog Suggestions */}
            <div className="pt-2">
              <p className="text-xs text-slate-500 mb-2">Quick click to add common student skills:</p>
              <div className="flex flex-wrap gap-1.5">
                {['Python', 'Java', 'SQL', 'React', 'HTML', 'CSS', 'JavaScript', 'Docker', 'Machine Learning', 'Communication', 'Teamwork'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      if (!studentSkills.some((sk) => sk.skill_name.toLowerCase() === s.toLowerCase())) {
                        setStudentSkills([...studentSkills, { skill_name: s, proficiency_level: 'Intermediate' }]);
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950/60 dark:hover:text-indigo-300 transition"
                  >
                    + {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Current Skills List */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Your Skills Portfolio ({studentSkills.length})
              </h3>
              <span className="text-xs text-slate-500">
                Adjust proficiency levels to calibrate recommendation accuracy
              </span>
            </div>

            {studentSkills.length === 0 ? (
              <p className="text-sm text-slate-500 py-4 text-center">No skills added yet. Use the tool above to add skills.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {studentSkills.map((s) => (
                  <div
                    key={s.skill_name}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 flex items-center justify-between"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{s.skill_name}</h4>
                      <div className="flex items-center gap-1 mt-1.5">
                        {(['Beginner', 'Intermediate', 'Advanced'] as ProficiencyLevel[]).map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => handleUpdateProficiency(s.skill_name, lvl)}
                            className={`px-2 py-0.5 text-[10px] rounded font-semibold transition ${
                              s.proficiency_level === lvl
                                ? lvl === 'Advanced'
                                  ? 'bg-emerald-600 text-white'
                                  : lvl === 'Intermediate'
                                  ? 'bg-indigo-600 text-white'
                                  : 'bg-cyan-600 text-white'
                                : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {lvl[0]}
                          </button>
                        ))}
                        <span className="text-[11px] text-slate-500 ml-1.5">{s.proficiency_level}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(s.skill_name)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 transition"
                      title="Remove skill"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: Interests & Career Goals */}
      {activeTab === 'interests' && (
        <div className="space-y-6">
          {/* Interests */}
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Personal Interests & Technologies
            </h2>
            <p className="text-xs text-slate-500">
              Select the tech sub-disciplines you are most enthusiastic about exploring.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {INTEREST_OPTIONS.map((item) => {
                const selected = interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      selected
                        ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {item} {selected && '✓'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Career Goals */}
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Target Career Roles
            </h2>
            <p className="text-xs text-slate-500">
              Which professional job positions are you actively targeting upon graduation?
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CAREER_GOAL_OPTIONS.map((goal) => {
                const selected = careerGoals.includes(goal);
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => toggleCareerGoal(goal)}
                    className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-semibold flex items-center justify-between transition-all ${
                      selected
                        ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span>{goal}</span>
                    <span className={`w-5 h-5 rounded-md flex items-center justify-center text-xs ${selected ? 'bg-indigo-600 text-white' : 'border border-slate-300 dark:border-slate-700'}`}>
                      {selected && '✓'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
