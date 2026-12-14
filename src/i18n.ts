import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en/translation.json";
import fa from "./locales/fa/translation.json";
import { STORAGE_KEYS } from "./utils/storageKeys";
import { safeGetItem, safeSetItem } from "./utils/storage";

// `appLanguage` is the session cache used before a user logs in. The
// per-user language preference lives in `userPreferences:<name>`.
const savedLanguage = safeGetItem(STORAGE_KEYS.appLanguage) || "en";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fa: { translation: fa },
  },

  lng: savedLanguage,
  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
});

const updateDocumentDirection = (language: string) => {
  const direction = language === "fa" ? "rtl" : "ltr";

  document.documentElement.lang = language;
  document.documentElement.dir = direction;
};

i18n.on("languageChanged", (language) => {
  safeSetItem(STORAGE_KEYS.appLanguage, language);
  updateDocumentDirection(language);
});

updateDocumentDirection(savedLanguage);

export default i18n;
