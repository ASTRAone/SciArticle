import React from 'react';

import { Checkbox, CheckboxProps } from '@material-tailwind/react';

type Props = CheckboxProps &
  React.RefAttributes<HTMLInputElement> & {
    crossOrigin?: unknown;
    error?: boolean;
  };

export const CustomCheckbox: React.FC<Props> = ({ crossOrigin, error, labelProps, ...rest }) => {
  return (
    <>
      <Checkbox
        {...rest}
        crossOrigin={crossOrigin}
      />
    </>
  );
};

export type { Props as PropsCustomCheckbox };
