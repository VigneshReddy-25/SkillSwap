export function getSkillsByType(user, type) {
  if (!user || !Array.isArray(user.skills)) return [];
  return user.skills.filter((skill) => skill.type === type);
}

function normalize(value) {
  return (value || '').trim().toLowerCase();
}

function skillsMatch(skillA, skillB) {
  const a = normalize(skillA.name);
  const b = normalize(skillB.name);
  if (!a || !b) return false;
  return a === b || a.includes(b) || b.includes(a);
}

export function computeSwapMatch(currentUser, candidate) {
  if (!currentUser || !candidate || currentUser.id === candidate.id) {
    return { score: 0, theyTeachYou: [], youTeachThem: [], isTwoWay: false };
  }

  const myOffered = getSkillsByType(currentUser, 'Offering');
  const myWanted = getSkillsByType(currentUser, 'Learning');
  const theirOffered = getSkillsByType(candidate, 'Offering');
  const theirWanted = getSkillsByType(candidate, 'Learning');

  const theyTeachYou = theirOffered.filter((offered) =>
    myWanted.some((wanted) => skillsMatch(offered, wanted))
  );

  const youTeachThem = myOffered.filter((offered) =>
    theirWanted.some((wanted) => skillsMatch(offered, wanted))
  );

  const isTwoWay = theyTeachYou.length > 0 && youTeachThem.length > 0;
  let score = theyTeachYou.length * 35 + youTeachThem.length * 30;
  if (isTwoWay) score += 25;

  // Bonus for shared categories when exact skill names differ
  const myCategories = new Set(myWanted.map((s) => s.category));
  const categoryOverlap = theirOffered.filter((s) => myCategories.has(s.category)).length;
  score += Math.min(categoryOverlap * 8, 16);

  return {
    score: Math.min(score, 100),
    theyTeachYou,
    youTeachThem,
    isTwoWay,
  };
}

export function getProfileCompletion(user) {
  if (!user) {
    return { percent: 0, completedSteps: 0, totalSteps: 6, missing: [] };
  }

  const offered = getSkillsByType(user, 'Offering');
  const wanted = getSkillsByType(user, 'Learning');

  const checks = [
    { label: 'Full name & headline', done: Boolean(user.name?.trim() && user.headline?.trim()) },
    { label: 'Location', done: Boolean(user.location?.trim()) },
    { label: 'Short bio (20+ chars)', done: Boolean(user.bio?.trim() && user.bio.trim().length >= 20) },
    { label: 'Experience level', done: Boolean(user.experienceLevel) },
    { label: 'At least 1 skill offered', done: offered.length > 0 },
    { label: 'At least 1 skill wanted', done: wanted.length > 0 },
  ];

  const completedSteps = checks.filter((c) => c.done).length;
  const percent = Math.round((completedSteps / checks.length) * 100);
  const missing = checks.filter((c) => !c.done).map((c) => c.label);

  return { percent, completedSteps, totalSteps: checks.length, missing };
}
