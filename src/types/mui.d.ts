import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    customBackground: {
      card: string;
      loginCard: string;
      navbar: string;
    };
    customBorder: {
      primary: string;
      secondary: string;
      login: string;
    };
    customText: {
      loginInput: string;
      loginLangLabel: string;
      loginLangItem: string;
    };
  }

  interface PaletteOptions {
    customBackground?: {
      card?: string;
      loginCard?: string;
      navbar?: string;
    };
    customBorder?: {
      primary?: string;
      secondary?: string;
      login?: string;
    };
    customText?: {
      loginInput?: string;
      loginLangLabel?: string;
      loginLangItem?: string;
    };
  }
}
