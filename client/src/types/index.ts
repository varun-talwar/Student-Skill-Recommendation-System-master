export interface User {
  id: string;
  full_name: string;
  email: string;
  is_admin?: boolean;
}

export interface StudentProfile {
  id?: string;
  user_id?: string;
  college_name: string;
  department: string;
  semester: string;
  degree: string;
  branch: string;
  cgpa: number;
  graduation_year: number;
  location: string;
  phone: string;
  academic_strengths: string;
  areas_improvement: string;
  interests: string[];
  career_goals: string[];
}

export type ProficiencyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface StudentSkill {
  id?: string;
  user_id?: string;
  skill_id?: string | null;
  skill_name: string;
  proficiency_level: ProficiencyLevel;
}

export interface SkillCatalogItem {
  id: string;
  skill_name: string;
  category: string;
}

export interface RoadmapPhase {
  phase: number;
  title: string;
  duration: string;
  skills: string[];
  description: string;
}

export interface CareerMatch {
  career_id: string;
  title: string;
  category: string;
  short_desc: string;
  description: string;
  median_salary: string;
  match_percentage: number;
  total_required: number;
  matched_count: number;
  missing_count: number;
  matched_skills: {
    skill_name: string;
    current_level: string;
    status: string;
  }[];
  missing_skills: string[];
  skill_gap_matrix: {
    skill_name: string;
    current_level: string;
    target_level: string;
    priority: string;
    status: string;
  }[];
  roadmap_phases: RoadmapPhase[];
}

export interface Course {
  id?: string;
  course_name: string;
  skill_name: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  platform: string;
  duration: string;
  course_url: string;
  description: string;
  rating: number;
  is_saved?: boolean;
  status?: 'not_started' | 'in_progress' | 'completed';
  progress_percentage?: number;
  reason?: string;
}

export interface Project {
  id?: string;
  project_name: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  required_skills: string[];
  tech_stack: string[];
  expected_outcome: string;
  estimated_hours: number;
  is_saved?: boolean;
  status?: 'not_started' | 'in_progress' | 'completed';
  progress_percentage?: number;
  known_skills?: string[];
  skills_to_learn?: string[];
}

export interface AssessmentQuestion {
  id: string;
  category: string;
  skill_tested: string;
  question: string;
  options: string[];
}

export interface AssessmentReview {
  id: string;
  question: string;
  category: string;
  skill_tested: string;
  selected_option: number | null;
  correct_option: number;
  is_correct: boolean;
  explanation: string;
}

export interface AssessmentResult {
  id?: string;
  score: number;
  total_questions: number;
  correct_answers: number;
  category_scores: Record<string, number>;
  strong_skills: string[];
  weak_skills: string[];
  recommended_skills: string[];
  assessment_date: string;
  review_details?: AssessmentReview[];
}

export interface RecommendationResponse {
  student_name: string;
  analyzed_at: string;
  top_career: CareerMatch;
  career_matches: CareerMatch[];
  skill_gap_analysis: {
    target_role: string;
    match_percentage: number;
    strong_skills: string[];
    skills_to_improve: string[];
    missing_skills: string[];
    detailed_matrix: {
      skill_name: string;
      current_level: string;
      target_level: string;
      priority: string;
      status: string;
    }[];
  };
  recommended_courses: Course[];
  recommended_projects: Project[];
  personalized_roadmap: RoadmapPhase[];
  ai_narrative: string;
  transparency_notes: {
    formula: string;
    weights: Record<string, string>;
    disclaimer: string;
  };
}

export interface ProgressSummary {
  summary: {
    total_skills: number;
    skills_improved: number;
    completed_courses: number;
    in_progress_courses: number;
    completed_projects: number;
    in_progress_projects: number;
    learning_hours: number;
    overall_progress: number;
    latest_assessment_score: number | null;
  };
  weekly_activity: { day: string; hours: number; activities: number }[];
  skills_distribution: { name: string; value: number }[];
  technical_skills: StudentSkill[];
  soft_skills: StudentSkill[];
  recent_activities: {
    id: string;
    item_type: 'course' | 'project';
    item_title: string;
    status: 'in_progress' | 'completed';
    progress_percentage: number;
    completed_at?: string;
  }[];
}
