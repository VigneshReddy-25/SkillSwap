import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  STORAGE_KEYS,
  loadInitialUsers,
  readStorage,
  writeStorage,
  removeStorage,
} from '../utils/storage';

const AuthContext = createContext(null);

const AVATAR_PALETTES = [
  { avatarBg: '#eef2ff', avatarColor: '#4338ca' },
  { avatarBg: '#f5f3ff', avatarColor: '#6d28d9' },
  { avatarBg: '#e0f2fe', avatarColor: '#0369a1' },
  { avatarBg: '#ecfdf5', avatarColor: '#047857' },
  { avatarBg: '#fffbeb', avatarColor: '#b45309' },
  { avatarBg: '#fff1f2', avatarColor: '#be123c' },
];

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => loadInitialUsers());
  const [session, setSession] = useState(() => readStorage(STORAGE_KEYS.SESSION, null));

  useEffect(() => {
    writeStorage(STORAGE_KEYS.USERS, users);
  }, [users]);

  const currentUser = useMemo(() => {
    if (!session?.userId) return null;
    return users.find((u) => u.id === session.userId) || null;
  }, [users, session]);

  useEffect(() => {
    if (session && !currentUser) {
      removeStorage(STORAGE_KEYS.SESSION);
      setSession(null);
    }
  }, [session, currentUser]);

  const login = (email, password) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, error: 'Please enter both email and password.' };
    }

    const matchedUser = users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!matchedUser || matchedUser.password !== password) {
      return { ok: false, error: 'Invalid email or password. Try one of the demo accounts.' };
    }

    const nextSession = { userId: matchedUser.id, loggedInAt: new Date().toISOString() };
    writeStorage(STORAGE_KEYS.SESSION, nextSession);
    setSession(nextSession);
    return { ok: true, user: matchedUser };
  };

  const register = ({ name, email, password, location = '', experienceLevel = 'Beginner' }) => {
    const cleanName = (name || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();

    if (cleanName.length < 2) {
      return { ok: false, error: 'Name must be at least 2 characters long.' };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!password || password.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters long.' };
    }
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const palette = AVATAR_PALETTES[users.length % AVATAR_PALETTES.length];
    const newUser = {
      id: `user-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      password,
      headline: 'SkillSwap Community Member',
      location: location.trim() || 'Remote',
      experienceLevel,
      bio: '',
      avatarBg: palette.avatarBg,
      avatarColor: palette.avatarColor,
      avatarUrl: '',
      joinedAt: new Date().toISOString(),
      skills: [],
    };

    const nextUsers = [...users, newUser];
    const nextSession = { userId: newUser.id, loggedInAt: new Date().toISOString() };
    setUsers(nextUsers);
    writeStorage(STORAGE_KEYS.SESSION, nextSession);
    setSession(nextSession);
    return { ok: true, user: newUser };
  };

  const logout = () => {
    removeStorage(STORAGE_KEYS.SESSION);
    setSession(null);
  };

  const updateProfile = (updates) => {
    if (!currentUser) return { ok: false, error: 'Not authenticated.' };
    const nextUsers = users.map((user) =>
      user.id === currentUser.id
        ? {
            ...user,
            ...updates,
            name: updates.name !== undefined ? updates.name.trim() : user.name,
            headline: updates.headline !== undefined ? updates.headline.trim() : user.headline,
            location: updates.location !== undefined ? updates.location.trim() : user.location,
            bio: updates.bio !== undefined ? updates.bio.trim() : user.bio,
            avatarUrl: updates.avatarUrl !== undefined ? updates.avatarUrl.trim() : user.avatarUrl,
          }
        : user
    );
    setUsers(nextUsers);
    return { ok: true };
  };

  const updateUserSkills = (nextSkills) => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((user) => (user.id === currentUser.id ? { ...user, skills: nextSkills } : user))
    );
  };

  const getUserById = (userId) => users.find((u) => u.id === userId) || null;

  const value = {
    users,
    currentUser,
    isAuthenticated: Boolean(currentUser),
    login,
    register,
    logout,
    updateProfile,
    updateUserSkills,
    getUserById,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
