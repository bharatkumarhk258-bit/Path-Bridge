// Server-side rule-based matching service mirroring frontend logic
const norm = (val) => String(val || '').trim().toLowerCase();

export function computeMatch(user, opportunity) {
  const userSkills = (user.skills || []).map(norm);
  const oppSkills = opportunity.skills || [];
  const matchedSkills = oppSkills.filter((s) => userSkills.includes(norm(s)));
  const missingSkills = oppSkills.filter((s) => !matchedSkills.includes(s));

  const components = [];
  if (oppSkills.length > 0) {
    components.push({ weight: 40, score: (matchedSkills.length / oppSkills.length) * 100 });
  }
  if (user.degree) {
    const degOk = (opportunity.degreeRequirements || []).some((d) => norm(d) === 'any' || norm(d) === norm(user.degree));
    components.push({ weight: 20, score: degOk ? 100 : 30 });
  }
  if (user.interests?.length) {
    const intOk = user.interests.some((i) => norm(i) === norm(opportunity.category));
    components.push({ weight: 20, score: intOk ? 100 : 50 });
  }
  if (user.preferences?.workMode) {
    const modeOk = norm(user.preferences.workMode) === norm(opportunity.workMode);
    components.push({ weight: 10, score: modeOk ? 100 : 60 });
  }
  if (user.currentYear) {
    const yearOk = (opportunity.eligibleYears || []).includes(Number(user.currentYear));
    components.push({ weight: 10, score: yearOk ? 100 : 30 });
  }

  const totalWeight = components.reduce((s, c) => s + c.weight, 0);
  const matchPercentage = totalWeight > 0
    ? Math.round(components.reduce((s, c) => s + c.score * c.weight, 0) / totalWeight)
    : 0;

  return { matchPercentage, matchedSkills, missingSkills };
}

