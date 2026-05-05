import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6366f1',
      light: '#818cf8',
      dark: '#4f46e5',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ec4899',
      light: '#f472b6',
      dark: '#db2777',
      contrastText: '#ffffff',
    },
    success: {
      main: '#10b981',
      light: '#34d399',
      dark: '#059669',
    },
    warning: {
      main: '#f59e0b',
      light: '#fbbf24',
      dark: '#d97706',
    },
    error: {
      main: '#ef4444',
      light: '#f87171',
      dark: '#dc2626',
    },
    info: {
      main: '#06b6d4',
      light: '#22d3ee',
      dark: '#0891b2',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#1e293b',
      secondary: '#64748b',
    },
    divider: '#e2e8f0',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
      background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2rem',
      lineHeight: 1.3,
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.75rem',
      lineHeight: 1.4,
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.5,
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.125rem',
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.5,
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0px 2px 1px -1px rgba(0,0,0,0.06),0px 1px 1px 0px rgba(0,0,0,0.04),0px 1px 3px 0px rgba(0,0,0,0.04)',
    '0px 3px 1px -2px rgba(0,0,0,0.06),0px 2px 2px 0px rgba(0,0,0,0.04),0px 1px 5px 0px rgba(0,0,0,0.04)',
    '0px 3px 3px -2px rgba(0,0,0,0.06),0px 3px 4px 0px rgba(0,0,0,0.04),0px 1px 8px 0px rgba(0,0,0,0.04)',
    '0px 2px 4px -1px rgba(0,0,0,0.06),0px 4px 5px 0px rgba(0,0,0,0.04),0px 1px 10px 0px rgba(0,0,0,0.04)',
    '0px 3px 5px -1px rgba(0,0,0,0.06),0px 5px 8px 0px rgba(0,0,0,0.04),0px 1px 14px 0px rgba(0,0,0,0.04)',
    '0px 3px 5px -1px rgba(0,0,0,0.06),0px 6px 10px 0px rgba(0,0,0,0.04),0px 1px 18px 0px rgba(0,0,0,0.04)',
    '0px 4px 8px -2px rgba(0,0,0,0.06),0px 6px 12px 2px rgba(0,0,0,0.04),0px 2px 20px 0px rgba(0,0,0,0.04)',
    '0px 5px 10px -3px rgba(0,0,0,0.06),0px 8px 16px 4px rgba(0,0,0,0.04),0px 3px 24px 0px rgba(0,0,0,0.04)',
    '0px 5px 10px -3px rgba(0,0,0,0.06),0px 10px 20px 6px rgba(0,0,0,0.04),0px 4px 30px 0px rgba(0,0,0,0.04)',
    '0px 6px 12px -4px rgba(0,0,0,0.06),0px 12px 24px 8px rgba(0,0,0,0.04),0px 5px 36px 0px rgba(0,0,0,0.04)',
    '0px 7px 14px -4px rgba(0,0,0,0.06),0px 14px 28px 10px rgba(0,0,0,0.04),0px 6px 42px 0px rgba(0,0,0,0.04)',
    '0px 7px 14px -4px rgba(0,0,0,0.06),0px 16px 32px 12px rgba(0,0,0,0.04),0px 7px 48px 0px rgba(0,0,0,0.04)',
    '0px 8px 16px -4px rgba(0,0,0,0.06),0px 18px 36px 14px rgba(0,0,0,0.04),0px 8px 54px 0px rgba(0,0,0,0.04)',
    '0px 8px 16px -4px rgba(0,0,0,0.06),0px 20px 40px 16px rgba(0,0,0,0.04),0px 9px 60px 0px rgba(0,0,0,0.04)',
    '0px 9px 18px -4px rgba(0,0,0,0.06),0px 22px 44px 18px rgba(0,0,0,0.04),0px 10px 66px 0px rgba(0,0,0,0.04)',
    '0px 9px 18px -4px rgba(0,0,0,0.06),0px 24px 48px 20px rgba(0,0,0,0.04),0px 11px 72px 0px rgba(0,0,0,0.04)',
    '0px 10px 20px -5px rgba(0,0,0,0.06),0px 26px 52px 22px rgba(0,0,0,0.04),0px 12px 78px 0px rgba(0,0,0,0.04)',
    '0px 10px 20px -5px rgba(0,0,0,0.06),0px 28px 56px 24px rgba(0,0,0,0.04),0px 13px 84px 0px rgba(0,0,0,0.04)',
    '0px 11px 22px -5px rgba(0,0,0,0.06),0px 30px 60px 26px rgba(0,0,0,0.04),0px 14px 90px 0px rgba(0,0,0,0.04)',
    '0px 11px 22px -5px rgba(0,0,0,0.06),0px 32px 64px 28px rgba(0,0,0,0.04),0px 15px 96px 0px rgba(0,0,0,0.04)',
    '0px 12px 24px -6px rgba(0,0,0,0.06),0px 34px 68px 30px rgba(0,0,0,0.04),0px 16px 102px 0px rgba(0,0,0,0.04)',
    '0px 12px 24px -6px rgba(0,0,0,0.06),0px 36px 72px 32px rgba(0,0,0,0.04),0px 17px 108px 0px rgba(0,0,0,0.04)',
    '0px 13px 26px -6px rgba(0,0,0,0.06),0px 38px 76px 34px rgba(0,0,0,0.04),0px 18px 114px 0px rgba(0,0,0,0.04)',
    '0px 13px 26px -6px rgba(0,0,0,0.06),0px 40px 80px 36px rgba(0,0,0,0.04),0px 19px 120px 0px rgba(0,0,0,0.04)',
    '0px 14px 28px -7px rgba(0,0,0,0.06),0px 42px 84px 38px rgba(0,0,0,0.04),0px 20px 126px 0px rgba(0,0,0,0.04)',
    '0px 14px 28px -7px rgba(0,0,0,0.06),0px 44px 88px 40px rgba(0,0,0,0.04),0px 21px 132px 0px rgba(0,0,0,0.04)',
    '0px 15px 30px -7px rgba(0,0,0,0.06),0px 46px 92px 42px rgba(0,0,0,0.04),0px 22px 138px 0px rgba(0,0,0,0.04)',
    '0px 15px 30px -7px rgba(0,0,0,0.06),0px 48px 96px 44px rgba(0,0,0,0.04),0px 23px 144px 0px rgba(0,0,0,0.04)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          padding: '10px 24px',
          borderRadius: 8,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 25px rgba(99, 102, 241, 0.25)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
          },
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #db2777 0%, #e11d48 100%)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: 6,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(226, 232, 240, 0.8)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            transition: 'all 0.3s ease',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#6366f1',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#6366f1',
              borderWidth: 2,
            },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        elevation1: {
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        },
      },
    },
  },
});

export default theme;
