import type { CardFooterStylesType } from '@material-tailwind/react';

type PropsStyles = {
  cardFooter: CardFooterStylesType;
};

export const cardFooterTheme: PropsStyles = {
  cardFooter: {
    defaultProps: {
      className: '',
    },
    styles: {
      base: {
        initial: {
          p: 'p-6',
        },
        divider: {
          borderWidth: 'border-t',
          borderColor: 'border-blue-gray-50',
        },
      },
    },
  },
};

export type { PropsStyles as CardFooterStyleProps };
