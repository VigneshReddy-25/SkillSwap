import { createContext, useContext } from 'react';
import catalogData from '../data/categories.json';
import { useAuth } from './AuthContext';

const SkillContext = createContext(null);

export function SkillProvider({ children }) {
  const { currentUser, updateUserSkills } = useAuth();

  const categories = catalogData.categories;
  const experienceLevels = catalogData.experienceLevels;
  const skillTypes = catalogData.skillTypes;

  const addSkill = ({ name, category, type, level, description = '' }) => {
    if (!currentUser) return { ok: false, error: 'You must be logged in.' };
    const cleanName = (name || '').trim();
    if (cleanName.length < 2) {
      return { ok: false, error: 'Skill name must be at least 2 characters.' };
    }

    const duplicate = (currentUser.skills || []).some(
      (s) => s.name.toLowerCase() === cleanName.toLowerCase() && s.type === type
    );
    if (duplicate) {
      return { ok: false, error: `You already listed "${cleanName}" under ${type}.` };
    }

    const newSkill = {
      id: `sk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      category,
      type,
      level,
      description: description.trim(),
    };

    updateUserSkills([...(currentUser.skills || []), newSkill]);
    return { ok: true, skill: newSkill };
  };

  const editSkill = (skillId, updates) => {
    if (!currentUser) return { ok: false, error: 'You must be logged in.' };
    const cleanName = (updates.name || '').trim();
    if (cleanName.length < 2) {
      return { ok: false, error: 'Skill name must be at least 2 characters.' };
    }

    const nextSkills = (currentUser.skills || []).map((skill) =>
      skill.id === skillId
        ? {
            ...skill,
            ...updates,
            name: cleanName,
            description: (updates.description || '').trim(),
          }
        : skill
    );
    updateUserSkills(nextSkills);
    return { ok: true };
  };

  const deleteSkill = (skillId) => {
    if (!currentUser) return;
    const nextSkills = (currentUser.skills || []).filter((skill) => skill.id !== skillId);
    updateUserSkills(nextSkills);
  };

  const getCategoryMeta = (categoryName) =>
    categories.find((c) => c.name === categoryName) || categories[0];

  const value = {
    categories,
    experienceLevels,
    skillTypes,
    addSkill,
    editSkill,
    deleteSkill,
    getCategoryMeta,
  };

  return <SkillContext.Provider value={value}>{children}</SkillContext.Provider>;
}

export function useSkills() {
  const ctx = useContext(SkillContext);
  if (!ctx) {
    throw new Error('useSkills must be used inside a SkillProvider');
  }
  return ctx;
}
