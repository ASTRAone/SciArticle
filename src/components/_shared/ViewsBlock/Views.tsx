import React from 'react';

import { Icon } from '../Icon';
import { CustomTypography } from '../Typography';

type Props = {
  count: number;
};

export const Views: React.FC<Props> = ({ count }) => {
  return (
    <div className="flex items-center gap-[9px]">
      <Icon
        type="eye"
        className="text-blue-50"
      />
      <CustomTypography className="text-blue-50">{count}</CustomTypography>
    </div>
  );
};
