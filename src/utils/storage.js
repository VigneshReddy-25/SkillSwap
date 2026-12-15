import initialUsers from '../data/users.json';
import initialConversations from '../data/conversations.json';

export const STORAGE_KEYS = {
  USERS: 'skillswap_users_v1',
  SESSION: 'skillswap_session_v1',
  CONVERSATIONS: 'skillswap_conversations_v1',
};

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or storage restriction errors gracefully
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage removal errors gracefully
  }
}

export function loadInitialUsers() {
  const existing = readStorage(STORAGE_KEYS.USERS, null);
  if (Array.isArray(existing) && existing.length > 0) {
    return existing;
  }
  writeStorage(STORAGE_KEYS.USERS, initialUsers);
  return initialUsers;
}

export function loadInitialConversations() {
  const existing = readStorage(STORAGE_KEYS.CONVERSATIONS, null);
  if (Array.isArray(existing)) {
    return existing;
  }
  writeStorage(STORAGE_KEYS.CONVERSATIONS, initialConversations);
  return initialConversations;
}
