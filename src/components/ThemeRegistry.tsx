'use client';

import * as React from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#F5A623', // Amber accent color
      contrastText: '#000000',
    },
    background: {
      default: '#0c0d0f',
      paper: '#121418',
    },
    text: {
      primary: '#ffffff',
      secondary: '#9aa0a6',
    },
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: { fontFamily: '"Playfair Display", var(--font-playfair), serif' },
    h2: { fontFamily: '"Playfair Display", var(--font-playfair), serif' },
    h3: { fontFamily: '"Playfair Display", var(--font-playfair), serif' },
    h4: { fontFamily: '"Playfair Display", var(--font-playfair), serif' },
    h5: { fontFamily: '"Playfair Display", var(--font-playfair), serif' },
    h6: { fontFamily: '"Playfair Display", var(--font-playfair), serif' },
  },
});

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ key: 'css' }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
