import React from 'react';

import { Tab, TabProps } from '@material-tailwind/react';

type Props = TabProps &
  React.RefAttributes<HTMLLIElement> & {
    placeholder?: string;
  };

export const CustomTab: React.FC<Props> = ({ placeholder, ...rest }) => {
  return (
    <Tab
      {...rest}
      placeholder={placeholder}
    />
  );
};

export type { Props as PropsCustomTab };
