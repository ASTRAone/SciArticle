import React from 'react';
import {
  Controller,
  ControllerRenderProps,
  RegisterOptions,
  useFormContext,
} from 'react-hook-form';

import { InputNumber } from '../InputNumber';
import { InputProps } from '../Input';

type Props = Omit<InputProps, keyof ControllerRenderProps | 'type'> & {
  name: string;
  rules?: RegisterOptions;
};

export const InputNumberForm: React.FC<Props> = ({ name, rules, error, inputRef, ...rest }) => {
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
        <InputNumber
          {...fields}
          onChange={onChange}
          value={value}
          {...rest}
          ref={inputRef}
          error={hasError}
        />
      )}
    />
  );
};
