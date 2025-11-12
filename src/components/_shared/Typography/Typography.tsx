import React from 'react';

import { Typography, type TypographyProps } from '@material-tailwind/react';

type Props = TypographyProps &
  React.RefAttributes<HTMLElement> & {
    placeholder?: string;
  };

export const CustomTypography: React.FC<Props> = ({ children, placeholder, ...rest }) => {
  return (
    <Typography
      placeholder={placeholder}
      {...rest}
    >
      {children}
    </Typography>
  );
};
