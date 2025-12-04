import { tss as tssMui } from 'tss-react/mui';
//import { tss } from 'tss-react';

export const tssMuiUseStyles = tssMui
  .withParams<{ color: 'red' | 'blue' }>()
  .create(({ theme, color }) => ({
    root: {
      color,
      '&:hover': {
        border: '4px solid black',
      },
      [theme.breakpoints.up('md')]: {
        border: '10px solid cyan',
      },
    },
  }));

// export const tssUseStyles = tss
//   .withParams<{ color: 'red' | 'blue' }>()
//   .create(({ color }) => ({
//     root: {
//       color,
//       '&:hover': {
//         border: '4px solid black',
//       },
//     },
//   }));
