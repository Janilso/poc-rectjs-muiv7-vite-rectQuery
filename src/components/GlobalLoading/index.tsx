import { Backdrop, CircularProgress } from '@mui/material';
import { useQueryClient } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';
import { styles } from './styles';

const GlobalLoading: React.FC = () => {
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const updateLoading = () => {
      const queriesLoading = queryClient.isFetching() > 0;
      const mutationsLoading = queryClient.isMutating() > 0;
      setIsLoading(queriesLoading || mutationsLoading);
    };

    const unsubQuery = queryClient.getQueryCache().subscribe(updateLoading);
    const unsubMutation = queryClient
      .getMutationCache()
      .subscribe(updateLoading);
    updateLoading();

    return () => {
      unsubQuery();
      unsubMutation();
    };
  }, [queryClient]);

  return (
    <Backdrop sx={styles.root} open={isLoading}>
      <CircularProgress color="inherit" />
    </Backdrop>
  );
};

export default GlobalLoading;
