import { useState } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  Input,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { useColorScheme } from "@mui/material/styles";
import { useAuth } from "../context/useAuth";
import {
  getUserPreferences,
  saveUserPreferences,
} from "../utils/userPreferences";
import type { UserPreferences } from "../utils/userPreferences";
import { validateName } from "../utils/validateName";
import { STORAGE_KEYS } from "../utils/storageKeys";
import { safeRemoveItem } from "../utils/storage";
import loginImg from "../assets/img/login-img.svg";
import loginImgDark from "../assets/img/login-img-dark.svg";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t, i18n } = useTranslation();
  const { mode, setMode } = useColorScheme();

  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");

  const handleNameChange = (value: string) => {
    setName(value);

    if (nameError) {
      setNameError(validateName(value));
    }
  };

  const handleLogin = () => {
    const error = validateName(name);

    if (error) {
      setNameError(error);
      toast.error(t(error));
      return;
    }

    const trimmedName = name.trim();
    const savedPreferences = getUserPreferences(trimmedName);

    const preferences: UserPreferences = savedPreferences ?? {
      name: trimmedName,
      language: i18n.resolvedLanguage === "fa" ? "fa" : "en",
      theme: "light",
      location: "",
    };

    saveUserPreferences({ ...preferences, name: trimmedName });

    // Apply the user's preferences to the current session.
    setMode(preferences.theme);

    if (preferences.language !== i18n.resolvedLanguage) {
      i18n.changeLanguage(preferences.language);
    }

    // Always start from the browser's current location on login.
    safeRemoveItem(STORAGE_KEYS.selectedLocation);

    login(trimmedName);
    toast.success(t("login.success.welcome", { name: trimmedName }));
    navigate("/", { replace: true });
  };

  const loginIllustration = mode === "dark" ? loginImgDark : loginImg;

  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center bg-primary-bg-light px-4 py-6 dark:bg-primary-bg-dark sm:px-6 sm:py-10">
      {/* Main Box */}
      <Box
        component="section"
        className="mb-6 flex w-full max-w-105 flex-col items-stretch overflow-hidden lg:mb-10 lg:max-w-240 lg:flex-row"
        sx={{
          bgcolor: "customBackground.loginCard",
          borderRadius: "12px",
          boxShadow: "0px 4px 8px 0px #00000040",
        }}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
          className="flex w-full flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:w-[52%] lg:px-10 lg:py-12"
        >
          <h1 className="mb-6 text-center text-xl font-bold text-[#050F24] dark:text-primary-text-dark sm:mb-8 sm:text-2xl">
            {t("login.title")}
          </h1>

          {/* Name Input */}
          <Input
            placeholder={t("login.placeholder")}
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            onBlur={() => {
              if (name.trim()) {
                setNameError(validateName(name));
              }
            }}
            inputProps={{ maxLength: 20 }}
            fullWidth
            disableUnderline
            sx={(theme) => ({
              color: "customText.loginInput",
              border: nameError
                ? "1px solid #d32f2f"
                : `1px solid ${theme.vars?.palette.customBorder.login}`,
              borderRadius: "6px",
              px: "12px",
              py: "14px",
              mb: { lg: "200px" },

              "&.Mui-focused": {
                borderColor: nameError
                  ? "#d32f2f"
                  : theme.vars?.palette.customBorder.primary,
              },
            })}
          />

          {/* Error Handling Over Button */}
          {nameError && (
            <FormHelperText error sx={{ mt: 1, ml: 0, textAlign: "center" }}>
              {t(nameError)}
            </FormHelperText>
          )}

          {/* Login Button */}
          <Button
            type="submit"
            variant="contained"
            disabled={!name.trim()}
            sx={{
              mt: 3,
              width: "100%",
              color: "#f3f4f7",
              bgcolor: "#2196F3",
              textAlign: "center",
              fontWeight: "500",
              fontSize: "15px",
              py: "10px",
              px: "22px",
              minHeight: "44px",
              boxShadow: "0px 3px 1px -2px #00000033",

              ":hover": {
                bgcolor: "#0289f5",
              },

              "&.Mui-disabled": {
                bgcolor: "#bdbdbd",
                color: "#fff",
                cursor: "not-allowed",
                pointerEvents: "auto",
              },
            }}
          >
            {t("login.button_text")}
          </Button>
        </form>

        {/* Light & Dark Mode Image */}
        <div className="hidden w-full shrink-0 overflow-hidden lg:block lg:w-[48%] lg:min-h-125 aspect-496/560">
          <img
            src={loginIllustration}
            alt={
              loginIllustration === loginImgDark
                ? "Login-Image_Dark"
                : "Login-Image"
            }
            className="h-full w-full scale-110 object-cover object-center dark:hidden rtl:scale-121"
            fetchPriority="high"
            decoding="async"
          />
          <img
            src={loginImgDark}
            alt=""
            aria-hidden="true"
            className="hidden h-full w-full scale-104 object-cover object-center dark:block"
          />
        </div>
      </Box>

      {/* Change Language */}
      <FormControl
        variant="standard"
        className="w-full max-w-105 sm:w-55 sm:max-w-none"
        sx={{ color: "customText.loginLangItem" }}
      >
        <InputLabel
          id="language-select-standard-label"
          sx={{ color: "customText.loginLangLabel" }}
        >
          {t("login.language")}
        </InputLabel>

        <Select
          labelId="language-select-standard-label"
          id="language-select-standard"
          value={i18n.resolvedLanguage ?? "en"}
          onChange={(e) => {
            i18n.changeLanguage(e.target.value);
          }}
          sx={{ color: "customText.loginLangItem" }}
        >
          <MenuItem value="en">English</MenuItem>
          <MenuItem value="fa" dir="rtl">
            فارسی
          </MenuItem>
        </Select>
      </FormControl>
    </div>
  );
};

export default LoginPage;
