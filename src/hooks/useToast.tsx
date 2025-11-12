import toast from 'react-hot-toast';

import { PropsToastSuccess, ToastSuccess } from '@components/_shared/Toast/components/ToastSuccess';
import { PropsToastError, ToastError } from '@components/_shared/Toast/components/ToastError';
import { PropsToastWarning, ToastWarning } from '@components/_shared/Toast/components/ToastWarning';
import { PropsToastInfo, ToastInfo } from '@components/_shared/Toast/components/ToastInfo';

type ReturnValue = {
  success: (props: PropsToastSuccess) => void;
  successCancel: (props: PropsToastSuccess) => void;
  error: (props: PropsToastError) => void;
  warning: (props: PropsToastWarning) => void;
  info: (props: PropsToastInfo) => void;
};

const useToast = (): ReturnValue => {
  const success = (props: PropsToastSuccess) => {
    toast.custom((tItem) => (
      <ToastSuccess
        {...props}
        toastItem={tItem}
      />
    ));
  };

  const successCancel = (props: PropsToastSuccess) => {
    toast.custom((tItem) => (
      <ToastSuccess
        {...props}
        type="cancel"
        toastItem={tItem}
      />
    ));
  };

  const error = (props: PropsToastError) => {
    toast.custom((tItem) => (
      <ToastError
        {...props}
        toastItem={tItem}
      />
    ));
  };

  const warning = (props: PropsToastWarning) => {
    toast.custom((tItem) => (
      <ToastWarning
        {...props}
        toastItem={tItem}
      />
    ));
  };

  const info = (props: PropsToastInfo) => {
    toast.custom((tItem) => (
      <ToastInfo
        {...props}
        toastItem={tItem}
      />
    ));
  };

  return { success, successCancel, error, warning, info };
};

export { useToast };
