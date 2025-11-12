import React from 'react';

import { CustomTypography } from '@components/_shared/Typography';

type Props = {
  text: string;
  className?: string;
};

export const Chip: React.FC<Props> = ({ text, className }) => {
  return <CustomTypography className={`text-xs rounded ${className}`}>{text}</CustomTypography>;
};
