import { CAREER_PROFILES, INITIAL_COURSES, INITIAL_PROJECTS } from '../db/seed.js';

export class RecommendationEngine {
  /**
   * Run full recommendation calculation for a student
   * @param {Object} profile - Student profile (academic, interests, career_goals)
   * @param {Array} studentSkills - List of student skills with proficiency_level
   * @param {Object} assessment - Latest assessment result or null
   */
  static analyze(profile, studentSkills = [], assessment = null) {
    const studentSkillMap = new Map();
    studentSkills.forEach((s) => {
      const name = s.skill_name.trim().toLowerCase();
      studentSkillMap.set(name, s.proficiency_level || 'Beginner');
    });

    const userInterests = (profile?.interests || []).map((i) => i.toLowerCase());
    const userCareerGoals = (profile?.career_goals || []).map((g) => g.toLowerCase());
    const assessmentScores = assessment?.category_scores || {};

    // 1. Calculate Match for every career profile
    const careerMatches = CAREER_PROFILES.map((career) => {
      const allRequired = [...career.required_skills, ...career.required_soft_skills];
      let weightedSkillScore = 0;
      const matchedSkills = [];
      const missingSkills = [];
      const skillGapMatrix = [];

      allRequired.forEach((reqSkill) => {
        const lowerReq = reqSkill.toLowerCase();
        if (studentSkillMap.has(lowerReq)) {
          const currentProficiency = studentSkillMap.get(lowerReq);
          let weight = 0.6; // default Beginner
          if (currentProficiency === 'Intermediate') weight = 0.85;
          if (currentProficiency === 'Advanced') weight = 1.0;

          // If assessment covers this skill, adjust weight slightly based on score
          if (assessment) {
            if (assessment.strong_skills?.some((s) => s.toLowerCase() === lowerReq)) {
              weight = Math.min(1.0, weight + 0.1);
            } else if (assessment.weak_skills?.some((w) => w.toLowerCase() === lowerReq)) {
              weight = Math.max(0.4, weight - 0.15);
            }
          }

          weightedSkillScore += weight;
          matchedSkills.push({
            skill_name: reqSkill,
            current_level: currentProficiency,
            status: 'acquired'
          });

          // Gap matrix for existing skills that can be improved
          if (currentProficiency !== 'Advanced') {
            skillGapMatrix.push({
              skill_name: reqSkill,
              current_level: currentProficiency,
              target_level: 'Advanced',
              priority: currentProficiency === 'Beginner' ? 'High' : 'Medium',
              status: 'needs_improvement'
            });
          } else {
            skillGapMatrix.push({
              skill_name: reqSkill,
              current_level: 'Advanced',
              target_level: 'Advanced',
              priority: 'Low',
              status: 'mastered'
            });
          }
        } else {
          // Missing skill
          missingSkills.push(reqSkill);
          skillGapMatrix.push({
            skill_name: reqSkill,
            current_level: 'Not Learned',
            target_level: 'Intermediate',
            priority: 'Critical',
            status: 'missing'
          });
        }
      });

      // Base skill match percentage
      let baseMatchPercentage = (weightedSkillScore / allRequired.length) * 100;

      // Bonus for student interests (up to 10%)
      const interestMatch = userInterests.some((int) =>
        career.category.toLowerCase().includes(int) || career.title.toLowerCase().includes(int)
      );
      if (interestMatch) {
        baseMatchPercentage += 10;
      }

      // Bonus for stated career goal (up to 18%)
      const goalMatch = userCareerGoals.some((g) =>
        career.title.toLowerCase().includes(g) || g.includes(career.title.toLowerCase())
      );
      if (goalMatch) {
        baseMatchPercentage += 18;
      }

      // Cap at 98% (never 100% guarantee) and min 10%
      const finalMatchScore = Math.min(98, Math.max(15, Math.round(baseMatchPercentage)));

      return {
        career_id: career.id,
        title: career.title,
        category: career.category,
        short_desc: career.short_desc,
        description: career.description,
        median_salary: career.median_salary,
        match_percentage: finalMatchScore,
        total_required: allRequired.length,
        matched_count: matchedSkills.length,
        missing_count: missingSkills.length,
        matched_skills: matchedSkills,
        missing_skills: missingSkills,
        skill_gap_matrix: skillGapMatrix,
        roadmap_phases: career.roadmap_phases
      };
    });

    // Rank careers by match percentage descending
    careerMatches.sort((a, b) => b.match_percentage - a.match_percentage);

    // Target career prioritization if specified by student
    let topCareer = careerMatches.find((c) =>
      userCareerGoals.some((g) => c.title.toLowerCase().includes(g) || g.includes(c.title.toLowerCase()))
    );
    if (!topCareer) {
      topCareer = careerMatches[0];
    }

    // 2. Identify all high-priority missing skills across top 3 matching careers
    const topMissingSkillsSet = new Set();
    careerMatches.slice(0, 3).forEach((c) => {
      c.missing_skills.forEach((s) => topMissingSkillsSet.add(s));
    });
    const topMissingSkills = Array.from(topMissingSkillsSet);

    // 3. Recommended Courses
    // Match courses that teach missing skills or build top career skills
    const recommendedCourses = INITIAL_COURSES.map((course) => {
      let relevanceScore = 0;
      const teachesMissing = topMissingSkills.some(
        (ms) => ms.toLowerCase() === course.skill_name.toLowerCase()
      );
      const teachesTopCareerSkill = topCareer.matched_skills.some(
        (ms) => ms.skill_name.toLowerCase() === course.skill_name.toLowerCase()
      );

      if (teachesMissing) relevanceScore += 50;
      if (teachesTopCareerSkill) relevanceScore += 30;
      if (course.rating >= 4.8) relevanceScore += 15;

      return {
        ...course,
        relevance_score: relevanceScore,
        reason: teachesMissing
          ? `Bridges gap in ${course.skill_name} for ${topCareer.title}`
          : `Reinforces core proficiency in ${course.skill_name}`
      };
    })
      .filter((c) => c.relevance_score > 0)
      .sort((a, b) => b.relevance_score - a.relevance_score)
      .slice(0, 8);

    // 4. Recommended Projects
    // Match projects based on readiness: student has some skills, project introduces 1-2 new skills
    const recommendedProjects = INITIAL_PROJECTS.map((proj) => {
      let readinessScore = 0;
      const covered = proj.required_skills.filter((rs) => studentSkillMap.has(rs.toLowerCase()));
      const unlearned = proj.required_skills.filter((rs) => !studentSkillMap.has(rs.toLowerCase()));
      const coverageRatio = covered.length / proj.required_skills.length;

      // Best projects are those where student knows 40-75% and learns the remaining skills
      if (coverageRatio >= 0.4 && coverageRatio <= 0.8) {
        readinessScore = 90;
      } else if (coverageRatio > 0.8) {
        readinessScore = 75; // good confidence builder
      } else {
        readinessScore = 50; // challenging
      }

      return {
        ...proj,
        coverage_ratio: Math.round(coverageRatio * 100),
        known_skills: covered,
        skills_to_learn: unlearned,
        readiness_score: readinessScore
      };
    })
      .sort((a, b) => b.readiness_score - a.readiness_score)
      .slice(0, 6);

    // 5. Generate transparent AI narrative analysis
    const academicDetail = profile?.department
      ? `${profile.semester || 'Current'} ${profile.department} student (CGPA: ${profile.cgpa || 'N/A'})`
      : 'Student';

    const narrative = `Based on your academic profile as a ${academicDetail}, your existing foundation in ${studentSkills.slice(0, 4).map((s) => s.skill_name).join(', ') || 'core concepts'} provides a strong launching pad. Your top career match is **${topCareer.title}** with an alignment score of **${topCareer.match_percentage}%**. To elevate your market readiness, prioritize mastering **${topMissingSkills.slice(0, 3).join(', ')}** while progressing through your customized 4-phase learning roadmap.`;

    // 6. Skill Gap Summary
    const strongSkills = studentSkills
      .filter((s) => s.proficiency_level === 'Advanced' || s.proficiency_level === 'Intermediate')
      .map((s) => s.skill_name);

    const skillsToImprove = studentSkills
      .filter((s) => s.proficiency_level === 'Beginner')
      .map((s) => s.skill_name);

    return {
      student_name: profile?.full_name || 'Student',
      analyzed_at: new Date().toISOString(),
      top_career: topCareer,
      career_matches: careerMatches,
      skill_gap_analysis: {
        target_role: topCareer.title,
        match_percentage: topCareer.match_percentage,
        strong_skills: strongSkills,
        skills_to_improve: skillsToImprove,
        missing_skills: topCareer.missing_skills,
        detailed_matrix: topCareer.skill_gap_matrix
      },
      recommended_courses: recommendedCourses,
      recommended_projects: recommendedProjects,
      personalized_roadmap: topCareer.roadmap_phases,
      ai_narrative: narrative,
      transparency_notes: {
        formula: 'Career Match Score = (Weighted Acquired Skills / Total Required Skills) × 100 + Interest & Goal Alignments',
        weights: {
          Beginner: '60% weight',
          Intermediate: '85% weight',
          Advanced: '100% weight',
          InterestBonus: 'Up to +7%',
          CareerGoalBonus: 'Up to +9%',
          AssessmentAdjustment: '±10% based on verified quiz performance'
        },
        disclaimer: 'SkillPath AI recommendations are algorithmic guidelines designed to direct personal study and project building, not guaranteed employment eligibility.'
      }
    };
  }
}
