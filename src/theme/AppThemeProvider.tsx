import AppTheme from './AppTheme';
import type { PropsWithChildren } from 'react';
import { ThemeProvider } from '@mui/material';
import './global.css';

export const AppThemeProvider: React.FC<PropsWithChildren> = ({ children }) => {
  return <ThemeProvider theme={AppTheme}>{children}</ThemeProvider>;
};
