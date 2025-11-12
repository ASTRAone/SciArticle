import React from 'react';
import {
  Controller,
  ControllerRenderProps,
  RegisterOptions,
  useFormContext,
} from 'react-hook-form';

import { CustomTextArea, TextareaProps } from '../Textarea';

type Props = Omit<TextareaProps, keyof ControllerRenderProps> & {
  name: string;
  rules?: RegisterOptions;
  textareaRef?:
    | ((
        | string
        | ((instance: HTMLTextAreaElement | null) => void)
        | React.RefObject<HTMLTextAreaElement>
      ) &
        ((instance: HTMLDivElement | null) => void))
    | null
    | undefined;
};

export const TextareaForm: React.FC<Props> = ({ name, rules, textareaRef, ...rest }) => {
  const {
    formState: { errors },
    control,
  } = useFormContext();

  const isError = !!errors[name];

  return (
    <Controller
      name={name}
      rules={rules}
      control={control}
      render={({ field }) => (
        <CustomTextArea
          {...field}
          error={isError}
          {...rest}
          ref={textareaRef}
        />
      )}
    />
  );
};
