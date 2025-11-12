import React from 'react';

import { Spinner, SpinnerProps } from '@material-tailwind/react';

type Props = SpinnerProps & React.RefAttributes<SVGSVGElement>;

export const CustomSpinner: React.FC<Props> = ({ className, ...rest }) => {
  return (
    <Spinner
      {...rest}
      className={className}
    />
  );
};
