import React from 'react';
import {
  Controller,
  ControllerRenderProps,
  RegisterOptions,
  useFormContext,
} from 'react-hook-form';

import { CustomCheckbox, PropsCustomCheckbox } from '../CustomCheckbox';

type Props = Omit<PropsCustomCheckbox, keyof ControllerRenderProps> & {
  name: string;
  rules?: RegisterOptions;
};

export const CheckboxForm: React.FC<Props> = ({
  name,
  rules,
  defaultChecked,
  inputRef,

  ...rest
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const hasError = !!errors[name];

  return (
    <Controller
      name={name}
      rules={rules}
      control={control}
      render={({ field: { onChange, value = defaultChecked } }, ...fields) => (
        <CustomCheckbox
          {...fields}
          {...rest}
          onChange={onChange}
          value={value}
          ref={inputRef}
          defaultChecked={defaultChecked}
          error={hasError}
        />
      )}
    />
  );
};
