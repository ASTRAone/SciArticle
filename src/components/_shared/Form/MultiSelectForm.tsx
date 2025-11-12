import React from 'react';
import {
  Controller,
  ControllerRenderProps,
  RegisterOptions,
  useFormContext,
} from 'react-hook-form';

import { CustomMultiSelect, MultiselectProps } from '../MultiSelect';

type Props = Omit<MultiselectProps, keyof ControllerRenderProps> & {
  name: string;
  rules?: RegisterOptions;
};

export const MultiSelectForm: React.FC<Props> = ({ name, rules, defaultValue, ...rest }) => {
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
      render={({ field: { onChange, value = defaultValue } }) => (
        <CustomMultiSelect
          {...rest}
          onChange={onChange}
          value={value}
          error={hasError}
          defaultValue={defaultValue}
        />
      )}
    />
  );
};
