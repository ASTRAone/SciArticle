import React from 'react';

import { CustomTypography } from '@components/_shared/Typography';

type Props = {
  text: string;
  className?: string;
};

export const Subjects: React.FC<Props> = ({ text, className }) => {
  return (
    <CustomTypography
      className={`${className} max-h-[23px] px-[10px] py-[4px] bg-sub-primary-100 text-xs text-black rounded`}
    >
      {text}
    </CustomTypography>
  );
};
