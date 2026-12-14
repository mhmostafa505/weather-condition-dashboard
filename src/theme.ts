import { createTheme } from "@mui/material/styles";

const createAppTheme = (direction: "ltr" | "rtl") =>
  createTheme({
    direction,

    cssVariables: {
      colorSchemeSelector: "class",
    },

    colorSchemes: {
      light: {
        palette: {
          background: {
            default: "#e1e9ee",
          },
          text: {
            primary: "#00000099",
            secondary: "#2196F3",
          },
          customText: {
            loginInput: "#111111",
            loginLangLabel: "#00000099",
            loginLangItem: "#000000DE",
          },
          customBackground: {
            navbar: "#CFEDFA",
            card: "#D5E0E7",
            loginCard: "#fff",
          },
          customBorder: {
            primary: "#2196F3",
            login: "#0000003B",
          },
        },
      },
      dark: {
        palette: {
          background: {
            default: "#292f45",
          },
          text: {
            primary: "#f3f4f7",
            secondary: "#52b0fa",
          },
          customText: {
            loginInput: "#f3f4f7",
            loginLangLabel: "#B3B3B3",
            loginLangItem: "#F3F3F3",
          },
          customBackground: {
            navbar: "#444",
            card: "#3F4861",
            loginCard: "#292F45",
          },
          customBorder: {
            primary: "#52b0fa",
            login: "#757575",
          },
        },
      },
    },
  });

export default createAppTheme;
