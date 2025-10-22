'use client';

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { createMuiTheme } from '@/theme/muiTheme';
import { useLanguage } from '@/contexts/LanguageContext';
import { useMemo } from 'react';

export function MuiThemeProvider({ children }: { children: React.ReactNode }) {
  const { isRTL } = useLanguage();

  const theme = useMemo(() => createMuiTheme(isRTL), [isRTL]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
