import React from 'react';
import { ToastPosition, Toaster } from 'react-hot-toast';
import { DefaultToastOptions } from 'react-hot-toast';

type Props = {
  position?: ToastPosition;
  containerClassName?: string;
};

export const Toast: React.FC<Props> = ({ position = 'top-right', containerClassName }) => {
  const duration = 2500;

  const defaultToastOptions: DefaultToastOptions = {
    duration,
  };
  return (
    <Toaster
      toastOptions={defaultToastOptions}
      position={position}
      containerClassName={containerClassName}
      gutter={16}
    />
  );
};
