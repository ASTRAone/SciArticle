import React, { forwardRef } from 'react';

import { Tooltip, TooltipProps } from '@material-tailwind/react';

type Props = TooltipProps & React.RefAttributes<HTMLDivElement>;

export const CustomTooltip: React.FC<Props> = forwardRef(({ children, ...rest }, ref) => {
  return (
    <Tooltip
      {...rest}
      ref={ref}
    >
      {children}
    </Tooltip>
  );
});

CustomTooltip.displayName = 'CustomTooltip';
