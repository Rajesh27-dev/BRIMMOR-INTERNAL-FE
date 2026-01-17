import { ThemeProvider, CssBaseline } from "@mui/material";
import { theme } from "../theme/Theme";
// import { theme } from "../theme/theme";

export const Providers = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    {children}
  </ThemeProvider>
);
