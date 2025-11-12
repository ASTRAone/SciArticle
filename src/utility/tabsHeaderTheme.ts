import { TabsHeaderStylesType } from '@material-tailwind/react';

type PropsStyles = {
  tabsHeader: TabsHeaderStylesType;
};

export const tabsHeaderTheme: PropsStyles = {
  tabsHeader: {
    defaultProps: {
      className: '',
    },
    styles: {
      base: {
        display: 'flex',
        position: 'relative',
        bg: 'bg-blue-gray-50',
        bgOpacity: 'bg-opacity-60',
        borderRadius: 'rounded-lg',
        p: 'p-1',
      },
      horizontal: {
        flexDirection: 'flex-row',
      },
      vertical: {
        flexDirection: 'flex-col',
      },
    },
  },
};

export type { PropsStyles as TabsHeaderStylesType };
