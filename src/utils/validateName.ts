// Validation returns translation keys (not translated sentences) so the UI can
// re-render the message correctly when the language changes.
export type NameValidationError =
  | "login.errors.nameMinLength"
  | "login.errors.nameMaxLength"
  | "login.errors.invalidName"
  | "";

// Letters, combining marks and the Persian zero-width non-joiner (U+200C).
const nameRegex = /^[\p{L}\p{M}\u200c]+(?:[ '\u2019-][\p{L}\p{M}\u200c]+)*$/u;

export const validateName = (name: string): NameValidationError => {
  const trimmedName = name.trim();

  if (trimmedName.length < 3) {
    return "login.errors.nameMinLength";
  }

  if (trimmedName.length > 20) {
    return "login.errors.nameMaxLength";
  }

  if (!nameRegex.test(trimmedName)) {
    return "login.errors.invalidName";
  }

  return "";
};
