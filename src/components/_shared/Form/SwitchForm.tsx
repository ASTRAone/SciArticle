import React from 'react';
import {
  Controller,
  ControllerRenderProps,
  RegisterOptions,
  useFormContext,
} from 'react-hook-form';

import { CustomSwitch, SwitchProps } from '../Switch';

type Props = Omit<SwitchProps, keyof ControllerRenderProps> & {
  name: string;
  rules?: RegisterOptions;
};

export const SwitchForm: React.FC<Props> = ({ name, rules, defaultChecked, inputRef, ...rest }) => {
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      rules={rules}
      control={control}
      render={({ field: { onChange, value = defaultChecked } }, ...fields) => (
        <CustomSwitch
          {...fields}
          {...rest}
          onChange={onChange}
          value={value}
          ref={inputRef}
          defaultChecked={defaultChecked}
        />
      )}
    />
  );
};
