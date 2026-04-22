export function calculateMatch(userSkills, requiredSkills) {
  // 🔥 Ensure both are arrays
  if (!Array.isArray(userSkills)) userSkills = [];
  if (!Array.isArray(requiredSkills)) requiredSkills = [];

  const matched = requiredSkills.filter(skill =>
    userSkills.includes(skill)
  );

  const score =
    requiredSkills.length === 0
      ? 0
      : (matched.length / requiredSkills.length) * 100;

  const missing = requiredSkills.filter(
    skill => !userSkills.includes(skill)
  );

  return {
    score: score.toFixed(1),
    matched,
    missing,
  };
}