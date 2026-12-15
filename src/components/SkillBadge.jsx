export default function SkillBadge({ skill, showLevel = false, compact = false }) {
  const isOffering = skill.type === 'Offering';
  const levelClass = `ss-level-${(skill.level || 'Beginner').toLowerCase()}`;

  return (
    <span
      className={`ss-skill-badge ${isOffering ? 'ss-skill-offering' : 'ss-skill-learning'}`}
      title={`${skill.type}: ${skill.name} (${skill.level})`}
    >
      <span>{skill.name}</span>
      {showLevel && !compact && (
        <span className={`ss-level-badge ${levelClass}`}>{skill.level}</span>
      )}
    </span>
  );
}
