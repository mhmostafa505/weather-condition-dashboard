import { createTheme } from "@mui/material/styles";

const theme = createTheme({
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
          secondary: "#2196F3",
        },
        customBackground: {
          navbar: "#CFEDFA",
          card: "#D5E0E7",
        },
        customBorder: {
          primary: "#2196F3",
        },
      },
    },
    dark: {
      palette: {
        background: {
          default: "#292f45",
        },
        text: {
          secondary: "#52b0fa",
        },
        customBackground: {
          navbar: "#444",
          card: "#3F4861",
        },
        customBorder: {
          primary: "#52b0fa",
        },
      },
    },
  },
});

export default theme;
