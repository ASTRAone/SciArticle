import React, { cloneElement } from 'react';

import { Button, ButtonProps } from '@material-tailwind/react';
import { IconObject } from '@utils/common';

import { CustomSpinner } from '../Spinner';

type Props = ButtonProps &
  React.RefAttributes<HTMLButtonElement> & {
    actions?: Array<IconObject>;
    isLoading?: boolean;
    placeholder?: string;
  };

export const CustomButton: React.FC<Props> = ({
  children,
  className,
  actions,
  isLoading = false,
  type = 'button',
  placeholder,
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
    <Button
      {...props}
      className={className}
      type={type}
      placeholder={placeholder}
    >
      <div className="flex items-center gap-3 text-center justify-center">
        {isLoading ? (
          <CustomSpinner />
        ) : (
          <div className="flex items-center gap-3 text-center justify-center">
            {actionsLeft}
            {children}
            {actionsRight}
          </div>
        )}
      </div>
    </Button>
  );
};

export type { Props as PropsButton };
