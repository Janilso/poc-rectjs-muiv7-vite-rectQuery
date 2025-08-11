import { createTheme } from '@mui/material';
import { appColors } from './appColors';
import { MuiTypography } from './componets/MuiTypography';
import { MuiButton } from './componets/MuiButton';

const AppTheme = createTheme({
  typography: {
    h2: {
      fontSize: 28,
      fontWeight: 400,
    },
  },
  palette: {
    appColors,
  },
  appColors,
  components: {
    MuiTypography,
    MuiButton,
  },
});

export default AppTheme;
