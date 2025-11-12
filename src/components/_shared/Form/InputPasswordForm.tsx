import React from 'react';
import {
  Controller,
  ControllerRenderProps,
  RegisterOptions,
  useFormContext,
} from 'react-hook-form';

import { InputProps } from '../Input';
import { InputPassword } from '../InputPassword';

type Props = Omit<InputProps, keyof ControllerRenderProps> & {
  name: string;
  rules?: RegisterOptions;
};

export const InputPasswordForm: React.FC<Props> = ({ name, rules, error, inputRef, ...rest }) => {
  const {
    formState: { errors },
    control,
  } = useFormContext();

  const hasError = !!errors[name] || error;

  return (
    <Controller
      name={name}
      rules={rules}
      control={control}
      render={({ field: { onChange, value = '' } }, ...fields) => (
        <InputPassword
          {...fields}
          onChange={onChange}
          value={value}
          {...rest}
          ref={inputRef}
          error={hasError}
          helper={errors[name]?.message}
        />
      )}
    />
  );
};
