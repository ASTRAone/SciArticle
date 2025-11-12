import React from 'react';
import {
  Controller,
  ControllerRenderProps,
  RegisterOptions,
  useFormContext,
} from 'react-hook-form';

import { CustomInput, InputProps } from '../Input';

type Props = Omit<InputProps, keyof ControllerRenderProps> & {
  name: string;
  rules?: RegisterOptions;
  disabled?: boolean;
};

export const InputForm: React.FC<Props> = ({ name, rules, error, inputRef, disabled, ...rest }) => {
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
        <CustomInput
          {...fields}
          onChange={onChange}
          value={value}
          {...rest}
          ref={inputRef}
          error={hasError}
          helper={errors[name]?.message}
          disabled={disabled}
        />
      )}
    />
  );
};
