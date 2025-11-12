import type { PopoverStylesType } from '@material-tailwind/react';

type PropsStyles = {
  popover: PopoverStylesType;
};

export const popupTheme: PropsStyles = {
  popover: {
    defaultProps: {
      placement: 'bottom',
      offset: 5,
      dismiss: {},
      animate: {
        unmount: {},
        mount: {},
      },
      className: '',
    },
    styles: {
      base: {
        bg: 'bg-white',
        p: 'p-4',
        border: 'border border-blue-gray-50',
        borderRadius: 'rounded-lg',
        boxShadow: 'shadow-lg shadow-blue-gray-500/10',
        fontFamily: 'font-sans',
        fontSize: 'text-sm',
        fontWeight: 'font-normal',
        color: 'text-blue-gray-500',
        outline: 'focus:outline-none',
        overflowWrap: 'break-words',
        whiteSpace: 'whitespace-normal',
      },
    },
  },
};

export type { PropsStyles as PopupStyleProps };
