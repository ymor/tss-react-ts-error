import { tss } from "tss-react/mui";

export const useStyles = tss.withName("derp").create(({theme}) => ({
  example: {
    marginBottom: theme.spacing(1),
    paddingRight: theme.spacing(1),
  },
}));

