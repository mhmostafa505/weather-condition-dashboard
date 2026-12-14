// Single source of truth for every localStorage key used by the app.
// Changing a value here changes it everywhere, so keep them stable.
export const STORAGE_KEYS = {
  appLanguage: "appLanguage",
  selectedLocation: "selectedLocation",
  muiMode: "mui-mode",
  currentUserPreferencesPrefix: "userPreferences:",
  legacyPreferences: "userPreferences",
} as const;
