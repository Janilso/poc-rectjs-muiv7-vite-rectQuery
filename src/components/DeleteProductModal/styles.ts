import { makeSxStyles } from '@theme/makeSxStyles';

export const styles = makeSxStyles({
  contant: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    bgcolor: 'background.paper',
    boxShadow: 24,
    pt: 2,
    px: 4,
    pb: 3,
    borderRadius: 4,
  },
  description: {
    mt: 2,
  },
  actions: {
    mt: 3,
    gap: 2,
  },
});
