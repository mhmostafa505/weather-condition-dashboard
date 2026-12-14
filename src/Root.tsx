import { useMemo } from "react";
import { BrowserRouter } from "react-router";
import { useTranslation } from "react-i18next";
import { CacheProvider } from "@emotion/react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import AuthProvider from "./context/AuthProvider";

import App from "./App";
import createAppTheme from "./theme";
import { ltrCache, rtlCache } from "./caches/emotionCache";

const Root = () => {
  const { i18n, ready } = useTranslation();

  const direction = i18n.resolvedLanguage === "fa" ? "rtl" : "ltr";

  const theme = useMemo(() => createAppTheme(direction), [direction]);

  const cache = direction === "rtl" ? rtlCache : ltrCache;

  if (!ready) return null;

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme} defaultMode="light">
        <CssBaseline />
        <BrowserRouter>
          <AuthProvider>
            <App />
          </AuthProvider>
        </BrowserRouter>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default Root;
