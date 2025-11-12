import React from 'react';
import InputMask from 'react-input-mask';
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
};

export const InputFormPhone: React.FC<Props> = ({ name, rules, error, inputRef, ...rest }) => {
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
        <InputMask
          {...fields}
          mask="+7 (999) 999 99 99"
          value={value}
          onChange={onChange}
        >
          {(inputProps): React.ReactNode => (
            <CustomInput
              {...inputProps}
              {...rest}
              type="tel"
              error={hasError}
              helper={errors[name]?.message}
            />
          )}
        </InputMask>
      )}
    />
  );
};
