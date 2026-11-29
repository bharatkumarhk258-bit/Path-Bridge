/**
 * PathBridge Transparent Rule-Based Matching & Eligibility Engine
 *
 * Weights (normalized when optional profile/opportunity criteria are absent):
 * - Skills match: 40%
 * - Degree/course match: 20%
 * - Interest/category match: 20%
 * - Work mode match: 10%
 * - Academic eligibility match: 10%
 */

function normalizeText(value) {
  return String(value || '').trim().toLowerCase();
}

export function calculateProfileCompletion(profile) {
  if (!profile) return { score: 0, missing: ['Profile details'] };

  const checks = [
    { label: 'Full name', ok: Boolean(profile.name?.trim()) },
    { label: 'College name', ok: Boolean(profile.college?.trim()) },
    { label: 'Degree & branch', ok: Boolean(profile.degree?.trim() && profile.branch?.trim()) },
    { label: 'Current academic year', ok: Boolean(profile.currentYear) },
    { label: 'Location', ok: Boolean(profile.location?.trim()) },
    { label: 'At least 3 skills', ok: Array.isArray(profile.skills) && profile.skills.length >= 3 },
    { label: 'At least 2 interests', ok: Array.isArray(profile.interests) && profile.interests.length >= 2 },
    { label: 'Work mode preference', ok: Boolean(profile.preferences?.workMode) },
  ];

  const completed = checks.filter((c) => c.ok).length;
  const missing = checks.filter((c) => !c.ok).map((c) => c.label);
  return {
    score: Math.round((completed / checks.length) * 100),
    missing,
  };
}

export function evaluateEligibility(profile, opportunity) {
  const checks = [];
  const studentDegree = normalizeText(profile?.degree);
  const studentBranch = normalizeText(profile?.branch);
  const studentYear = Number(profile?.currentYear) || null;
  const studentCgpa = profile?.cgpa !== undefined && profile?.cgpa !== null && profile?.cgpa !== ''
    ? Number(profile.cgpa)
    : null;

  // 1. Degree requirement
  const reqDegrees = opportunity.degreeRequirements || [];
  if (reqDegrees.length === 0 || reqDegrees.some((d) => normalizeText(d) === 'any')) {
    checks.push({
      criterion: 'Degree',
      status: 'Meets requirement',
      detail: 'Open to all undergraduate/postgraduate degrees.',
    });
  } else if (!studentDegree) {
    checks.push({
      criterion: 'Degree',
      status: 'Needs verification',
      detail: `Requires ${reqDegrees.join(', ')}. Add your degree in Profile to confirm.`,
    });
  } else if (reqDegrees.some((d) => normalizeText(d) === studentDegree)) {
    checks.push({
      criterion: 'Degree',
      status: 'Meets requirement',
      detail: `Your degree (${profile.degree}) is eligible.`,
    });
  } else {
    checks.push({
      criterion: 'Degree',
      status: 'Does not meet requirement',
      detail: `Requires ${reqDegrees.join(', ')}; your profile lists ${profile.degree}.`,
    });
  }

  // 2. Branch requirement
  const reqBranches = opportunity.branchRequirements || [];
  if (reqBranches.length === 0 || reqBranches.some((b) => normalizeText(b) === 'any')) {
    checks.push({
      criterion: 'Academic Branch',
      status: 'Meets requirement',
      detail: 'Open to students from any academic branch.',
    });
  } else if (!studentBranch) {
    checks.push({
      criterion: 'Academic Branch',
      status: 'Needs verification',
      detail: `Prefers ${reqBranches.join(', ')}. Add your branch to confirm.`,
    });
  } else if (
    reqBranches.some(
      (b) => studentBranch.includes(normalizeText(b)) || normalizeText(b).includes(studentBranch)
    )
  ) {
    checks.push({
      criterion: 'Academic Branch',
      status: 'Meets requirement',
      detail: `Your branch (${profile.branch}) aligns with eligible branches.`,
    });
  } else {
    checks.push({
      criterion: 'Academic Branch',
      status: 'Does not meet requirement',
      detail: `Listed for ${reqBranches.join(', ')}; your profile lists ${profile.branch}.`,
    });
  }

  // 3. Academic year
  const reqYears = opportunity.eligibleYears || [];
  if (reqYears.length === 0) {
    checks.push({
      criterion: 'Academic Year',
      status: 'Meets requirement',
      detail: 'Open to all college years.',
    });
  } else if (!studentYear) {
    checks.push({
      criterion: 'Academic Year',
      status: 'Needs verification',
      detail: `Eligible years: Year ${reqYears.join(', ')}. Add your current year to confirm.`,
    });
  } else if (reqYears.includes(studentYear)) {
    checks.push({
      criterion: 'Academic Year',
      status: 'Meets requirement',
      detail: `Year ${studentYear} is within the eligible range (Years ${reqYears.join(', ')}).`,
    });
  } else {
    checks.push({
      criterion: 'Academic Year',
      status: 'Does not meet requirement',
      detail: `Open to Years ${reqYears.join(', ')}; your profile is Year ${studentYear}.`,
    });
  }

  // 4. Minimum CGPA
  if (opportunity.minCgpa === null || opportunity.minCgpa === undefined) {
    checks.push({
      criterion: 'Minimum CGPA',
      status: 'Meets requirement',
      detail: 'No minimum CGPA requirement specified.',
    });
  } else if (studentCgpa === null || Number.isNaN(studentCgpa)) {
    checks.push({
      criterion: 'Minimum CGPA',
      status: 'Needs verification',
      detail: `Requires ${opportunity.minCgpa}+ CGPA. Add your CGPA in Profile to verify.`,
    });
  } else if (studentCgpa >= opportunity.minCgpa) {
    checks.push({
      criterion: 'Minimum CGPA',
      status: 'Meets requirement',
      detail: `Your CGPA (${studentCgpa}) meets the ${opportunity.minCgpa} threshold.`,
    });
  } else {
    checks.push({
      criterion: 'Minimum CGPA',
      status: 'Does not meet requirement',
      detail: `Requires ${opportunity.minCgpa}+ CGPA; your profile lists ${studentCgpa}.`,
    });
  }

  const met = checks.filter((c) => c.status === 'Meets requirement');
  const notMet = checks.filter((c) => c.status === 'Does not meet requirement');
  const needsVerification = checks.filter((c) => c.status === 'Needs verification');

  let overallStatus = 'Meets requirement';
  if (notMet.length > 0) {
    overallStatus = 'Does not meet requirement';
  } else if (needsVerification.length > 0) {
    overallStatus = 'Needs verification';
  }

  return {
    overallStatus,
    checks,
    met,
    notMet,
    needsVerification,
    disclaimer:
      'Eligibility checks compare your profile against demo criteria. Always confirm final rules on the official portal.',
  };
}

export function matchOpportunity(profile, opportunity) {
  const studentSkills = (profile?.skills || []).map(normalizeText);
  const oppSkills = opportunity.skills || [];

  const matchedSkills = oppSkills.filter((skill) =>
    studentSkills.some(
      (s) => s === normalizeText(skill) || s.includes(normalizeText(skill)) || normalizeText(skill).includes(s)
    )
  );
  const missingSkills = oppSkills.filter((skill) => !matchedSkills.includes(skill));

  const weightedComponents = [];
  const unknownCriteria = [];

  // 1. Skills match (40%)
  if (oppSkills.length > 0) {
    const skillRatio = matchedSkills.length / oppSkills.length;
    weightedComponents.push({
      key: 'skills',
      label: 'Skills Match',
      weight: 40,
      score: Math.round(skillRatio * 100),
      detail:
        matchedSkills.length > 0
          ? `Matches ${matchedSkills.length} of ${oppSkills.length} listed skills (${matchedSkills.join(', ')}).`
          : `0 of ${oppSkills.length} listed skills currently in profile.`,
    });
  }

  // 2. Degree/course match (20%)
  const eligibility = evaluateEligibility(profile, opportunity);
  const degreeCheck = eligibility.checks.find((c) => c.criterion === 'Degree');
  const branchCheck = eligibility.checks.find((c) => c.criterion === 'Academic Branch');

  if (degreeCheck?.status === 'Needs verification' && branchCheck?.status === 'Needs verification') {
    unknownCriteria.push('Degree and branch not provided in profile');
  } else {
    let courseScore = 100;
    if (degreeCheck?.status === 'Does not meet requirement') courseScore -= 50;
    if (branchCheck?.status === 'Does not meet requirement') courseScore -= 50;
    if (degreeCheck?.status === 'Needs verification' || branchCheck?.status === 'Needs verification') {
      courseScore = Math.max(courseScore - 20, 60);
      unknownCriteria.push('Course details need verification');
    }
    weightedComponents.push({
      key: 'course',
      label: 'Degree & Course Match',
      weight: 20,
      score: Math.max(0, courseScore),
      detail: `${profile?.degree || 'Degree'} ${profile?.branch ? `in ${profile.branch}` : ''}`.trim() || 'Course evaluated',
    });
  }

  // 3. Interest / category match (20%)
  const studentInterests = (profile?.interests || []).map(normalizeText);
  const prefCategories = (profile?.preferences?.categories || []).map(normalizeText);
  const oppText = normalizeText(`${opportunity.category} ${opportunity.title} ${opportunity.description}`);

  if (studentInterests.length === 0 && prefCategories.length === 0) {
    unknownCriteria.push('Interests not specified in profile');
  } else {
    const categoryMatched =
      studentInterests.includes(normalizeText(opportunity.category)) ||
      prefCategories.includes(normalizeText(opportunity.category));
    const keywordMatches = studentInterests.filter((interest) => oppText.includes(interest));

    let interestScore = 35;
    if (categoryMatched) interestScore += 40;
    if (keywordMatches.length > 0) interestScore += Math.min(25, keywordMatches.length * 15);
    interestScore = Math.min(100, interestScore);

    weightedComponents.push({
      key: 'interest',
      label: 'Interest & Category Match',
      weight: 20,
      score: interestScore,
      detail:
        keywordMatches.length > 0 || categoryMatched
          ? `Aligns with your interest in ${[
              categoryMatched ? opportunity.category : null,
              ...keywordMatches,
            ]
              .filter(Boolean)
              .slice(0, 3)
              .join(', ')}.`
          : `Category (${opportunity.category}) is outside your primary saved interests.`,
    });
  }

  // 4. Work mode match (10%)
  const prefMode = normalizeText(profile?.preferences?.workMode);
  const oppMode = normalizeText(opportunity.workMode);
  if (!prefMode) {
    unknownCriteria.push('Work mode preference not set');
  } else {
    const modeScore =
      prefMode === 'any' || prefMode === oppMode
        ? 100
        : oppMode === 'hybrid'
          ? 70
          : 40;
    weightedComponents.push({
      key: 'workMode',
      label: 'Work Mode Match',
      weight: 10,
      score: modeScore,
      detail:
        modeScore === 100
          ? `Matches your ${profile.preferences.workMode} preference.`
          : `Opportunity is ${opportunity.workMode}; your preference is ${profile.preferences.workMode}.`,
    });
  }

  // 5. Academic eligibility match (10%)
  const yearCheck = eligibility.checks.find((c) => c.criterion === 'Academic Year');
  const cgpaCheck = eligibility.checks.find((c) => c.criterion === 'Minimum CGPA');
  if (yearCheck?.status === 'Needs verification' && cgpaCheck?.status === 'Needs verification') {
    unknownCriteria.push('Academic year & CGPA not provided');
  } else {
    let acadScore = 100;
    if (yearCheck?.status === 'Does not meet requirement') acadScore -= 60;
    if (cgpaCheck?.status === 'Does not meet requirement') acadScore -= 40;
    if (yearCheck?.status === 'Needs verification' || cgpaCheck?.status === 'Needs verification') {
      acadScore = Math.max(acadScore - 15, 70);
      unknownCriteria.push('Some academic eligibility fields unverified');
    }
    weightedComponents.push({
      key: 'academic',
      label: 'Academic Eligibility',
      weight: 10,
      score: Math.max(0, acadScore),
      detail: eligibility.overallStatus,
    });
  }

  // Normalize score across available weights so missing profile info doesn't unfairly zero out
  const totalWeight = weightedComponents.reduce((sum, item) => sum + item.weight, 0);
  const weightedSum = weightedComponents.reduce((sum, item) => sum + item.score * item.weight, 0);
  const matchPercentage = totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;

  // Build transparent Opportunity DNA explanation
  const reasons = [];
  if (matchedSkills.length > 0) {
    reasons.push(`you have ${matchedSkills.slice(0, 3).join(', ')} skills`);
  }
  if (branchCheck?.status === 'Meets requirement' && profile?.branch) {
    reasons.push(`you are studying ${profile.branch}`);
  }
  const interestComp = weightedComponents.find((c) => c.key === 'interest');
  if (interestComp && interestComp.score >= 70) {
    reasons.push(`it aligns with your interest in ${opportunity.category}`);
  }

  const explanation =
    reasons.length > 0
      ? `Recommended because ${reasons.join(', ')}.`
      : `Listed as a ${opportunity.category} opportunity; add more skills or interests to refine this match.`;

  return {
    matchPercentage,
    matchedSkills,
    missingSkills,
    weightedComponents,
    unknownCriteria,
    eligibility,
    explanation,
  };
}

export function buildGapRoadmap(profile, opportunity, matchResult) {
  const matchedSkills = matchResult?.matchedSkills || [];
  const missingSkills = matchResult?.missingSkills || [];
  const docs = profile?.documents || {};

  const missingDocuments = (opportunity.requiredDocuments || []).filter((doc) => {
    const d = normalizeText(doc);
    if (d.includes('resume') || d.includes('cv')) return !docs.resumeReady;
    if (d.includes('github')) return !docs.githubReady;
    if (d.includes('transcript') || d.includes('marksheet')) return !docs.transcriptReady;
    if (d.includes('sop') || d.includes('essay')) return !docs.sopReady;
    return true;
  });

  const steps = [];

  if (missingSkills.length > 0) {
    missingSkills.slice(0, 2).forEach((skill) => {
      steps.push({
        id: `skill-${normalizeText(skill).replace(/\s+/g, '-')}`,
        type: 'Suggested Preparation',
        title: `Learn ${skill} fundamentals`,
        description: `Build practical familiarity with ${skill} through guided exercises and small scripts.`,
      });
    });
  }

  if (opportunity.suggestedProjects?.length > 0) {
    steps.push({
      id: 'project-1',
      type: 'Suggested Preparation',
      title: `Build project: ${opportunity.suggestedProjects[0]}`,
      description: 'Create a clean, documented project and upload the code + README to GitHub.',
    });
  } else {
    steps.push({
      id: 'project-default',
      type: 'Suggested Preparation',
      title: `Complete 1 mini-project relevant to ${opportunity.category}`,
      description: 'Document your problem statement, approach, and outcome in a public repository.',
    });
  }

  if (!docs.githubReady && (opportunity.requiredDocuments || []).some((d) => normalizeText(d).includes('github'))) {
    steps.push({
      id: 'doc-github',
      type: 'Official Requirement',
      title: 'Organize your GitHub portfolio',
      description: 'Pin 2–3 clean repositories with clear READMEs before submitting.',
    });
  }

  steps.push({
    id: 'doc-resume',
    type: 'Official Requirement',
    title: 'Tailor resume & required documents',
    description: `Prepare: ${(opportunity.requiredDocuments || ['Resume']).join(', ')}.`,
  });

  steps.push({
    id: 'verify-eligibility',
    type: 'Official Requirement',
    title: 'Review official eligibility & deadline',
    description: `Confirm all criteria on the ${opportunity.organization} portal before ${opportunity.deadline}.`,
  });

  steps.push({
    id: 'submit-app',
    type: 'Official Requirement',
    title: 'Submit application if eligible',
    description: 'Double-check links, PDF formatting, and contact details before final submission.',
  });

  return {
    targetTitle: opportunity.title,
    organization: opportunity.organization,
    currentReadiness: matchResult?.matchPercentage || 0,
    requiredSkills: opportunity.skills || [],
    studentHasSkills: matchedSkills,
    missingSkills,
    missingDocuments,
    suggestedProjects: opportunity.suggestedProjects || [],
    learningResources: opportunity.learningResources || [],
    steps,
  };
}

export function calculateApplicationReadiness(profile, opportunity, checklistState = {}) {
  const profileComp = calculateProfileCompletion(profile);
  const match = matchOpportunity(profile, opportunity);
  const totalChecklist = 6;
  const completedChecklist = Object.values(checklistState).filter(Boolean).length;

  const daysLeft = Math.ceil(
    (new Date(opportunity.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );
  const deadlineScore = daysLeft > 7 ? 100 : daysLeft >= 0 ? 70 : 0;

  const acadScore =
    match.eligibility.overallStatus === 'Meets requirement'
      ? 100
      : match.eligibility.overallStatus === 'Needs verification'
        ? 65
        : 25;

  const skillsScore =
    opportunity.skills.length > 0
      ? Math.round((match.matchedSkills.length / opportunity.skills.length) * 100)
      : 100;

  const prepScore = Math.round((completedChecklist / totalChecklist) * 100);

  const docs = profile?.documents || {};
  const docCount = [docs.resumeReady, docs.githubReady, docs.transcriptReady].filter(Boolean).length;
  const docScore = Math.round((docCount / 3) * 100);

  const overall = Math.round(
    profileComp.score * 0.15 +
      skillsScore * 0.25 +
      docScore * 0.2 +
      acadScore * 0.2 +
      deadlineScore * 0.1 +
      prepScore * 0.1
  );

  return {
    overall,
    daysLeft,
    breakdown: [
      { label: 'Profile Completeness', score: profileComp.score },
      { label: 'Required Skills', score: skillsScore },
      { label: 'Required Documents', score: docScore },
      { label: 'Academic Requirements', score: acadScore },
      { label: 'Deadline Status', score: deadlineScore },
      { label: 'Application Preparation', score: prepScore },
    ],
    disclaimer:
      'Readiness score reflects preparation progress only and does not guarantee eligibility or selection.',
  };
}

