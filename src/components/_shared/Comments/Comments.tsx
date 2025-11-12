import React from 'react';

import { Icon } from '../Icon';
import { CustomTypography } from '../Typography';

type Props = {
  onClick?: () => void;
  count: number;
};

export const Comments: React.FC<Props> = ({ onClick = () => {}, count }) => {
  return (
    <div
      className="flex items-center gap-[7px]"
      onClick={onClick}
    >
      <Icon
        type="message"
        className="text-blue-700"
      />
      <CustomTypography>{count}</CustomTypography>
    </div>
  );
};
