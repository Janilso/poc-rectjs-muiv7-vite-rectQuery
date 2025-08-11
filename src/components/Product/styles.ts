import { makeSxStyles } from '@theme/makeSxStyles';

export const styles = makeSxStyles({
  root: (theme) => ({
    maxWidth: { xs: 305, md: 500 },
    borderRadius: 4,
    border: '1px solid',
    borderColor: 'appColors.borderLight',

    [theme.breakpoints.down('sm')]: {},
    '.MuiCardContent-root': {
      position: 'relative',
    },
  }),
  title: {
    fontSize: { xs: 12, sm: 18 },
    color: 'appColors.grey500',
    fontWeight: 500,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    '-webkit-line-clamp': '1',
    '-webkit-box-orient': 'vertical',
  },
  price: {
    fontSize: 18,
    color: 'appColors.grey700',
    fontWeight: 700,
  },
  description: {
    color: 'appColors.grey400',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    '-webkit-line-clamp': '3',
    '-webkit-box-orient': 'vertical',
  },
  category: {
    position: 'absolute',
    top: -40,
    right: 8,
    bgcolor: 'appColors.white',
    borderRadius: 4,
    p: (theme) => theme.spacing(0.5, 2),
  },
  button: {
    borderRadius: 50,
  },
});
