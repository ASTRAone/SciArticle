import { ButtonStyleTypes } from '@material-tailwind/react';

type PropsStyles = {
  button: ButtonStyleTypes;
};

export const buttonTheme: PropsStyles = {
  button: {
    defaultProps: {
      variant: 'outlined',
      size: 'md',
      color: 'white',
      fullWidth: false,
      ripple: true,
    },
    valid: {
      variants: ['filled', 'outlined', 'gradient', 'text'],
      sizes: ['sm', 'md', 'lg'],
      colors: [
        'white',
        'blue-gray',
        'gray',
        'brown',
        'deep-orange',
        'orange',
        'amber',
        'yellow',
        'lime',
        'light-green',
        'green',
        'teal',
        'cyan',
        'light-blue',
        'blue',
        'indigo',
        'deep-purple',
        'purple',
        'pink',
        'red',
        'sub-primary',
        'primary-alert',
        'dark-primary',
        'primary-alert-hover',
        'primary-alert-disabled',
        'white-disabled',
        'primary-dark-hover',
        'dark-primary-disabled',
        'dark-primary-text-disabled',
        'primary',
        'primary-hover',
        'primary-disabled',
      ],
    },
    styles: {
      base: {
        initial: {
          textTransform: 'initial',
          fontWeight: 400,
        },
      },
      sizes: {
        sm: {
          fontSize: 'text-xs',
        },
        md: {
          fontSize: 'text-base',
          py: 'py-2',
          px: 'px-6',
        },
        lg: {
          fontSize: 'text-sm',
        },
      },
      variants: {
        outlined: {
          white: {
            backgroud: 'bg-white',
            color: 'text-black',
            border: 'border border-black',
            disabled:
              'disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none disabled:border-gray-500 disabled:bg-gray-400 disabled:text-gray-700',
            hover: 'hover:bg-sub-primary-100',
          },
        },
        filled: {
          red: {
            backgroud: 'bg-primary-alert-100',
            color: 'text-white',
            border: 'border border-dark-primary-100',
            disabled:
              'disabled:shadow-none disabled:pointer-events-none disabled:bg-primary-alert-disabled-100 disabled:text-white-disabled-50',
            hover: 'hover:bg-primary-alert-hover-100',
          },
          blue: {
            backgroud: 'bg-dark-primary-100',
            color: 'text-white',
            disabled:
              'disabled:shadow-none disabled:pointer-events-none disabled:bg-dark-primary-disabled-50 disabled:text-dark-primary-text-disabled-100',
            hover: 'hover:bg-primary-dark-hover-100',
          },
          'light-blue': {
            backgroud: 'bg-primary-100',
            color: 'text-white',
            disabled:
              'disabled:shadow-none disabled:pointer-events-none disabled:bg-primary-disabled-100 disabled:text-primary-disabled-50',
            hover: 'hover:bg-primary-hover-100',
          },
          gray: {
            backgroud: 'bg-primary-100',
            color: 'text-white',
            disabled:
              'disabled:shadow-none disabled:pointer-events-none disabled:bg-gray-300 disabled:text-gray-600',
            hover: 'hover:bg-primary-hover-100',
          },
        },
      },
    },
  },
};

export type { PropsStyles as ButtonStyleProps };
