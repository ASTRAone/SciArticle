import React from 'react';

import {
  Dialog,
  DialogProps,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from '@material-tailwind/react';
import { handler } from '@material-tailwind/react/types/components/dialog';

import { CustomTypography } from '../Typography';
import { CustomButton } from '../Button';
import { Icon } from '../Icon';

type Props = DialogProps &
  React.RefAttributes<HTMLDivElement> & {
    open: boolean;
    children: React.ReactNode;
    closeDialog?: () => void;
    onSubmit?: () => void;
    title?: string;
    text?: string;
    btnOkText?: string;
    btnCancelText?: string;
    classNameHeader?: string;
    classNameBody?: string;
    classNameFooter?: string;
    placeholder?: string;
    handler?: handler;
  };

export const CustomDialog: React.FC<Props> = ({
  open,
  onSubmit = () => {},
  closeDialog = () => {},
  text,
  title,
  btnOkText,
  btnCancelText,
  children,
  classNameHeader,
  classNameBody,
  classNameFooter,
  placeholder,
  handler,
  ...rest
}) => {
  return (
    <Dialog
      {...rest}
      open={open}
      size="xs"
      className="py-3.5"
      placeholder={placeholder}
      handler={handler}
    >
      <div className="flex flex-col items-center">
        <div className="">
          <DialogHeader
            placeholder={placeholder}
            className={`p-0 flex flex-col items-center ${classNameHeader}`}
          >
            <CustomTypography
              variant="lead"
              className="text-sub-primary-50"
            >
              {title}
            </CustomTypography>
            {text && (
              <CustomTypography
                className="text-sub-primary-50/60"
                variant="small"
              >
                {text}
              </CustomTypography>
            )}
          </DialogHeader>
        </div>
        <DialogBody
          placeholder={placeholder}
          className={`my-[17px] ${classNameBody}`}
        >
          {children}
        </DialogBody>
        <DialogFooter
          placeholder={placeholder}
          className={`p-0 flex items-center gap-[24px] ${classNameFooter}`}
        >
          {btnOkText && onSubmit && (
            <CustomButton
              onClick={onSubmit}
              className="outline-none w-[130px]"
              variant="filled"
              color="light-blue"
            >
              {btnOkText}
            </CustomButton>
          )}
          {btnCancelText && closeDialog && (
            <CustomButton
              onClick={closeDialog}
              className="outline-none w-[130px]"
            >
              {btnCancelText}
            </CustomButton>
          )}
        </DialogFooter>
        <Icon
          type="close"
          className="cursor-pointer absolute top-2.5 right-2.5"
          onClick={closeDialog}
        />
      </div>
    </Dialog>
  );
};

export type { Props as DialogProps };
