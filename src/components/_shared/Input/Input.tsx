import React, { cloneElement } from 'react';
import { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';

import { Input, InputProps } from '@material-tailwind/react';
import { IconObject } from '@utils/common';

import { CustomTypography } from '../Typography';

type Props = InputProps &
  React.RefAttributes<HTMLInputElement> & {
    iconHelp?: React.ReactNode;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    helper?: FieldError | Merge<FieldError, FieldErrorsImpl<any>> | string;
    crossOrigin?: string;
    actions?: Array<IconObject>;
  };

export const CustomInput: React.FC<Props> = ({
  helper,
  iconHelp,
  error,
  crossOrigin,
  actions,
  ...props
}) => {
  const actionsLeft: Array<JSX.Element> = [];
  const actionsRight: Array<JSX.Element> = [];

  if (actions) {
    actions.forEach((action) => {
      const icon = cloneElement(action.icon, {
        key: action.icon.type,
        ...action.icon.props,
        className: action.icon.props.className,
      });

      action.align === 'left' ? actionsLeft.push(icon) : actionsRight.push(icon);
    });
  }

  return (
    <div className="w-full">
      <Input
        {...props}
        error={error}
        crossOrigin={crossOrigin}
      />
      {helper && (
        <CustomTypography
          variant="small"
          color={error ? 'red' : 'gray'}
          className="mt-2 flex items-center gap-1 font-normal text-xs"
        >
          <>
            {iconHelp}
            {helper}
          </>
        </CustomTypography>
      )}
    </div>
  );
};

export type { Props as InputProps };
