import GlobalLoading from '@components/GlobalLoading';
import { AppRoutes } from './routes';
import { AppThemeProvider } from './theme';

function App() {
  return (
    <AppThemeProvider>
      <AppRoutes />
      <GlobalLoading />
    </AppThemeProvider>
  );
}

export default App;
