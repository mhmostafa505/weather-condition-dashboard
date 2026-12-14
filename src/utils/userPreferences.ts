import { STORAGE_KEYS } from "./storageKeys";
import { safeGetItem, safeRemoveItem, safeSetItem } from "./storage";

export type ThemePreference = "light" | "dark";
export type LanguagePreference = "en" | "fa";

export interface UserPreferences {
  name: string;
  language: LanguagePreference;
  theme: ThemePreference;
  location: string;
}

const normalizeName = (name: string) => name.trim().toLowerCase();

// Preferences are stored per user under
// `userPreferences:<lowercased, trimmed, URI-encoded name>`.
const getStorageKey = (name: string) =>
  `${STORAGE_KEYS.currentUserPreferencesPrefix}${encodeURIComponent(
    normalizeName(name),
  )}`;

export const saveUserPreferences = (preferences: UserPreferences) => {
  safeSetItem(
    getStorageKey(preferences.name),
    JSON.stringify({ ...preferences, name: preferences.name.trim() }),
  );
};

export const getUserPreferences = (name: string): UserPreferences | null => {
  if (!name.trim()) return null;

  const savedPreferences = safeGetItem(getStorageKey(name));

  if (savedPreferences) {
    try {
      return JSON.parse(savedPreferences) as UserPreferences;
    } catch {
      return null;
    }
  }

  // One-time migration of the old single-user record.
  const legacyPreferences = safeGetItem(STORAGE_KEYS.legacyPreferences);

  if (!legacyPreferences) return null;

  try {
    const parsed = JSON.parse(legacyPreferences) as UserPreferences;

    if (normalizeName(parsed.name) !== normalizeName(name)) return null;

    saveUserPreferences(parsed);
    safeRemoveItem(STORAGE_KEYS.legacyPreferences);

    return parsed;
  } catch {
    return null;
  }
};

export const updateUserPreferences = (
  name: string,
  patch: Partial<Omit<UserPreferences, "name">>,
) => {
  const currentPreferences = getUserPreferences(name);

  if (!currentPreferences) return;

  saveUserPreferences({ ...currentPreferences, ...patch });
};
