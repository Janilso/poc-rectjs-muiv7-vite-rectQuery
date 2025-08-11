declare module '@mui/material/styles' {
  interface Theme {
    appColors: Record<string, string>;
  }
  interface ThemeOptions {
    appColors: Record<string, string>;
  }

  interface Palette {
    appColors: Record<string, string>;
  }
  interface PaletteOptions {
    appColors?: Record<string, string>;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    h2semibold: true;
  }
}
