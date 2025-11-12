import { TabPanelStylesType } from '@material-tailwind/react';

type PropsStyles = {
  tabPanel: TabPanelStylesType;
};

export const tabPanelTheme: PropsStyles = {
  tabPanel: {
    defaultProps: {
      className: '',
    },
    styles: {
      base: {
        width: 'w-full',
        height: 'h-max',
        color: 'text-gray-700',
        p: 'p-4',
        fontSmoothing: 'antialiased',
        fontFamily: 'font-sans',
        fontSize: 'text-base',
        fontWeight: 'font-light',
        lineHeight: 'leading-relaxed',
      },
    },
  },
};

export type { PropsStyles as TabPanelStyleProps };
