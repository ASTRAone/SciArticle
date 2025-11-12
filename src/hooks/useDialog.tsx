import React from 'react';

import { CustomDialog, DialogProps } from '@components/_shared/Dialog';

import { PopupControls, usePopupControls } from './usePopupControls';

type ReturnValue = PopupControls & {
  Dialog: React.FC<DialogProps>;
};

export const useDialog = (): ReturnValue => {
  const { isOpened, closePopup, openPopup, togglePopup } = usePopupControls();

  const WrapperDialog = (props: DialogProps) => {
    const onClose = () => {
      props.closeDialog?.();
      closePopup();
    };

    return (
      <CustomDialog
        {...props}
        open={isOpened}
        closeDialog={onClose}
      />
    );
  };
  return {
    Dialog: WrapperDialog,
    isOpened,
    closePopup,
    openPopup,
    togglePopup,
  };
};
