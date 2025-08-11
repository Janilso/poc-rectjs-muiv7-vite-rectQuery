import { darken, type Components } from '@mui/material';
import { appColors } from '../appColors';

export const MuiButton: Components['MuiButton'] = {
  defaultProps: {
    variant: 'contained',
    size: 'medium',
    disableElevation: true,
  },
  variants: [
    {
      props: { size: 'medium' },
      style: {
        padding: 12,
        minWidth: 152,
      },
    },
    {
      props: { color: 'primary' },
      style: {
        background: appColors.primary,
        color: appColors.white,
        '&:hover': {
          background: darken(appColors.primary, 0.4),
        },
      },
    },
    {
      props: { color: 'secondary' },
      style: {
        background: appColors.secondary,
        color: appColors.primary,
        '&:hover': {
          background: darken(appColors.secondary, 0.4),
        },
      },
    },
    {
      props: { color: 'info' },
      style: {
        background: appColors.white,
        color: appColors.primary,

        '&:hover': {
          background: darken(appColors.white, 0.1),
        },
      },
    },
    {
      props: { variant: 'outlined' },
      style: {
        borderColor: appColors.primary,
      },
    },
  ],
  styleOverrides: {
    root: {
      minWidth: 136,
      fontSize: 14,
      textTransform: 'none',
      fontWeight: 600,
    },
  },
};
