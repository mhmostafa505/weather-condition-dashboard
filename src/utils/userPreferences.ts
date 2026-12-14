export type ThemePreference = "light" | "dark";
export type LanguagePreference = "en" | "fa";

export interface UserPreferences {
  name: string;
  language: LanguagePreference;
  theme: ThemePreference;
  location: string;
}

const STORAGE_PREFIX = "userPreferences:";
const LEGACY_STORAGE_KEY = "userPreferences";

const normalizeName = (name: string) => name.trim().toLowerCase();

const getStorageKey = (name: string) =>
  `${STORAGE_PREFIX}${encodeURIComponent(normalizeName(name))}`;

export const saveUserPreferences = (preferences: UserPreferences) => {
  localStorage.setItem(
    getStorageKey(preferences.name),
    JSON.stringify({ ...preferences, name: preferences.name.trim() }),
  );
};

export const getUserPreferences = (name: string): UserPreferences | null => {
  if (!name.trim()) return null;

  const savedPreferences = localStorage.getItem(getStorageKey(name));

  if (savedPreferences) {
    try {
      return JSON.parse(savedPreferences) as UserPreferences;
    } catch {
      return null;
    }
  }

  // One-time migration of the old single-user record.
  const legacyPreferences = localStorage.getItem(LEGACY_STORAGE_KEY);

  if (!legacyPreferences) return null;

  try {
    const parsed = JSON.parse(legacyPreferences) as UserPreferences;

    if (normalizeName(parsed.name) !== normalizeName(name)) return null;

    saveUserPreferences(parsed);
    localStorage.removeItem(LEGACY_STORAGE_KEY);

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
