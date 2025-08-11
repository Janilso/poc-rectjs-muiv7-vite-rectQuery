import { render, type RenderOptions } from '@testing-library/react';

import type { ReactElement } from 'react';
import { AppThemeProvider } from '@theme/AppThemeProvider';
import { BrowserRouter } from 'react-router';

const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <BrowserRouter>
      <AppThemeProvider>{children}</AppThemeProvider>
    </BrowserRouter>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from '@testing-library/react';
export { customRender as render };
