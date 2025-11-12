import React from 'react';
import {
  Controller,
  ControllerRenderProps,
  RegisterOptions,
  useFormContext,
} from 'react-hook-form';

import { InputProps } from '../Input';
import { CustomTagInput } from '../TagInput';

type Props = Omit<InputProps, keyof ControllerRenderProps> & {
  name: string;
  rules?: RegisterOptions;
};

export const CustomTagInputForm: React.FC<Props> = ({ name, rules, inputRef, error, ...rest }) => {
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
      render={({ field: { onChange, value = [] } }, ...fields) => (
        <CustomTagInput
          {...fields}
          onChange={onChange}
          value={value}
          {...rest}
          ref={inputRef}
          err={hasError}
        />
      )}
    />
  );
};
