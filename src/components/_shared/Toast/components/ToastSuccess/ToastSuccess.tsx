import React from 'react';
import toast, { Toast } from 'react-hot-toast';

import { Icon } from '@components/_shared/Icon';
import { CustomTypography } from '@components/_shared/Typography';

type Props = {
  title?: string;
  text?: string;
  type?: 'accept' | 'cancel';
  hasClose?: boolean;
  toastItem?: Toast;
};

export const ToastSuccess: React.FC<Props> = ({
  title,
  text,
  type = 'accept',
  hasClose = true,
  toastItem,
}) => {
  const onClose = () => toast.dismiss(toastItem?.id);

  return (
    <div className="flex items-center gap-[15px] relative p-[15px] min-w-[346px] border-2 rounded-lg border-green-200 bg-green-50">
      <Icon
        type={type === 'accept' ? 'circle-check' : 'basket'}
        size="xl"
        className="text-green-200 shrink-0"
      />
      {(title || text) && (
        <div>
          {title && (
            <CustomTypography className="text-base font-bold text-black max-w-[383px] truncate ">
              {title}
            </CustomTypography>
          )}
          {text && (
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

export type { Props as PropsToastSuccess };
