import React from 'react';
import toast, { Toast } from 'react-hot-toast';

import { Icon } from '@components/_shared/Icon';
import { CustomTypography } from '@components/_shared/Typography';

type Props = {
  title?: string;
  text?: string | React.ReactNode;
  hasClose?: boolean;
  toastItem?: Toast;
};

export const ToastInfo: React.FC<Props> = ({ title, text, hasClose = true, toastItem }) => {
  const onClose = () => toast.dismiss(toastItem?.id);

  return (
    <div className="flex items-center gap-[15px] relative p-[15px] min-w-[346px] border-2 rounded-lg border-primary-100 bg-[#EFF5FE]">
      <Icon
        type="info"
        className="text-primary-200 shrink-0"
      />
      {(title || text) && (
        <div>
          {title && (
            <CustomTypography className="text-base font-bold text-black truncate max-w-[383px] ">
              {title}
            </CustomTypography>
          )}
          {text !== undefined && (
            <CustomTypography className="text-sm text-black truncate max-w-[383px]">
              {text}
            </CustomTypography>
          )}
        </div>
      )}

      {hasClose && (
        <Icon
          type="close"
          className="w-[14px] absolute top-[10px] right-[10px] cursor-pointer"
          onClick={onClose}
        />
      )}
    </div>
  );
};

export type { Props as PropsToastInfo };
