import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    customBackground: {
      card: string;
      section: string;
      navbar: string;
    };
    customBorder: {
      primary: string;
      secondary: string;
    };
  }

  interface PaletteOptions {
    customBackground?: {
      card?: string;
      section?: string;
      navbar?: string;
    };
    customBorder?: {
      primary?: string;
      secondary?: string;
    };
  }
}
