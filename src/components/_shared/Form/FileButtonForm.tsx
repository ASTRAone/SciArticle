import React from 'react';
import { Controller, RegisterOptions, useFormContext } from 'react-hook-form';

import { FileButton, PropsFileButton } from '../FileButton';

type Props = PropsFileButton & {
  name: string;
  rules?: RegisterOptions;
};

export const FileButtonForm: React.FC<Props> = ({ name, rules, ...rest }) => {
  const {
    formState: { errors },
    control,
  } = useFormContext();

  const hasError = !!errors[name];

  return (
    <Controller
      name={name}
      rules={rules}
      control={control}
      render={({ field: { onChange, value } }, ...fields) => (
        <FileButton
          {...fields}
          onChangeForm={onChange}
          value={value}
          {...rest}
          error={hasError}
        />
      )}
    />
  );
};
