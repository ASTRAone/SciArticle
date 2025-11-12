import { TabsBodyStylesType } from '@material-tailwind/react';

type PropsStyles = {
  tabsBody: TabsBodyStylesType;
};

export const tabsBodyTheme: PropsStyles = {
  tabsBody: {
    defaultProps: {
      animate: {
        unmount: {},
        mount: {},
      },
      className: '',
    },
    styles: {
      base: {
        display: 'block',
        width: 'w-full',
        position: 'relative',
        bg: 'bg-transparent',
        overflow: 'overflow-hidden',
      },
    },
  },
};

export type { PropsStyles as TabsBodyStyleProps };
