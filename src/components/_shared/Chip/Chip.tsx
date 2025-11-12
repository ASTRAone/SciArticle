import { Chip, ChipProps } from '@material-tailwind/react';
import React from 'react';

type Props = ChipProps;

export const CustomChip: React.FC<Props> = (props) => {
  return <Chip {...props} />;
};

export type { Props as ChipProps };
