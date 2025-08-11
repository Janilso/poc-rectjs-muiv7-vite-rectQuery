import { makeSxStyles } from '@theme/makeSxStyles';

export const styles = makeSxStyles({
  root: (theme) => ({
    color: theme.appColors.white,
    zIndex: theme.zIndex.modal + 1,
  }),
});
