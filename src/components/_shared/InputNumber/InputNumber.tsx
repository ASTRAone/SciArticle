import React from 'react';

import { CustomInput, InputProps } from '../Input';

type Props = Omit<InputProps, 'type'>;

const NOT_AVAILABLE_SYMBOLS_REGEXP = /[^0-9.]/g;
const INT_FORMAT_REGEXP = /\d+/g;

export const InputNumber: React.FC<Props> = ({ value = '', onChange, onBlur, ...rest }) => {
  const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(NOT_AVAILABLE_SYMBOLS_REGEXP, '');
    event.target.value = value.match(INT_FORMAT_REGEXP)?.[0] ?? '';

    onChange?.(event);
  };

  const onInputBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    if (value) {
      event.target.value = parseFloat(value as string).toString();
      onChange?.(event);
    }

    onBlur?.(event);
  };

  return (
    <CustomInput
      {...rest}
      type="text"
      onChange={onInputChange}
      onBlur={onInputBlur}
    />
  );
};
