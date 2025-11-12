import React from 'react';

import { Switch, SwitchProps } from '@material-tailwind/react';

type Props = SwitchProps & React.RefAttributes<HTMLInputElement>;

export const CustomSwitch: React.FC<Props> = ({ ...rest }) => {
  return (
    <Switch
      {...rest}
      crossOrigin={undefined}
    />
  );
};

export type { Props as SwitchProps };
