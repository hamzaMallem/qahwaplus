// Material UI Theme for Qahwa+ Store
// Integrates with existing Tailwind brand colors

import { createTheme, ThemeOptions } from '@mui/material/styles';

// Brand colors matching Tailwind config
const brandColors = {
  rust: '#C76946',
  terracotta: '#D4825D',
  coral: '#E89B7E',
  cream: '#F5E6D3',
  warmWhite: '#FAF7F2',
  charcoal: '#2C2C2C',
  softGray: '#6B6B6B',
  lightGray: '#E5E5E5',
};

export const createMuiTheme = (isRTL: boolean = false): ThemeOptions => {
  return createTheme({
    direction: isRTL ? 'rtl' : 'ltr',
    palette: {
      primary: {
        main: brandColors.rust,
        light: brandColors.terracotta,
        dark: '#A85839',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: brandColors.coral,
        light: '#F0B89E',
        dark: '#D6836A',
        contrastText: '#FFFFFF',
      },
      background: {
        default: brandColors.warmWhite,
        paper: '#FFFFFF',
      },
      text: {
        primary: brandColors.charcoal,
        secondary: brandColors.softGray,
      },
      divider: brandColors.lightGray,
      error: {
        main: '#D32F2F',
      },
      warning: {
        main: '#ED6C02',
      },
      info: {
        main: '#0288D1',
      },
      success: {
        main: '#2E7D32',
      },
    },
    typography: {
      fontFamily: 'var(--font-inter), var(--font-cairo), sans-serif',
      h1: {
        fontSize: '3rem',
        fontWeight: 700,
        lineHeight: 1.2,
        color: brandColors.charcoal,
      },
      h2: {
        fontSize: '2.5rem',
        fontWeight: 700,
        lineHeight: 1.3,
        color: brandColors.charcoal,
      },
      h3: {
        fontSize: '2rem',
        fontWeight: 600,
        lineHeight: 1.4,
        color: brandColors.charcoal,
      },
      h4: {
        fontSize: '1.5rem',
        fontWeight: 600,
        lineHeight: 1.4,
        color: brandColors.charcoal,
      },
      h5: {
        fontSize: '1.25rem',
        fontWeight: 600,
        lineHeight: 1.5,
        color: brandColors.charcoal,
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 600,
        lineHeight: 1.5,
        color: brandColors.charcoal,
      },
      body1: {
        fontSize: '1rem',
        lineHeight: 1.6,
      },
      body2: {
        fontSize: '0.875rem',
        lineHeight: 1.6,
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '9999px',
            padding: '12px 24px',
            fontSize: '1rem',
            fontWeight: 600,
            boxShadow: 'none',
            '&:hover': {
              boxShadow: '0 4px 12px rgba(199, 105, 70, 0.2)',
            },
          },
          contained: {
            '&:hover': {
              boxShadow: '0 4px 12px rgba(199, 105, 70, 0.3)',
            },
          },
          sizeLarge: {
            padding: '16px 32px',
            fontSize: '1.125rem',
          },
          sizeSmall: {
            padding: '8px 16px',
            fontSize: '0.875rem',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: '24px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: '12px',
            fontWeight: 600,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: '12px',
            },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: '24px',
            padding: '8px',
          },
        },
      },
      MuiBottomNavigation: {
        styleOverrides: {
          root: {
            borderRadius: '24px 24px 0 0',
            boxShadow: '0 -4px 16px rgba(0, 0, 0, 0.1)',
          },
        },
      },
    },
    breakpoints: {
      values: {
        xs: 0,
        sm: 640,
        md: 768,
        lg: 1024,
        xl: 1280,
      },
    },
  });
};
