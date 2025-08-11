import { Button, Grid, Typography } from '@mui/material';
import React from 'react';
import { styles } from './styles';
import { useNavigate } from 'react-router';
import { ROUTES_NAME } from 'routes/routesName';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Grid sx={styles.casa}>
      <Typography>Page Not Found</Typography>
      <Button onClick={() => navigate(ROUTES_NAME.HOME)}>
        Ir para página principal
      </Button>
    </Grid>
  );
};

export default NotFound;
