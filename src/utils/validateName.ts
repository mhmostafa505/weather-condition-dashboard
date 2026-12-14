import type { TFunction } from "i18next";

export const validateName = (name: string, t: TFunction) => {
  const trimmedName = name.trim();

  if (trimmedName.length < 3) {
    return t("login.errors.nameMinLength");
  }

  if (trimmedName.length > 20) {
    return t("login.errors.nameMaxLength");
  }

  const nameRegex = /^[\p{L}\p{M}]+(?:[ '\u2019-][\p{L}\p{M}]+)*$/u;

  if (!nameRegex.test(trimmedName)) {
    return t("login.errors.invalidName");
  }

  return "";
};
