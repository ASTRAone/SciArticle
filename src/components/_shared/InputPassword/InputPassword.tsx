import React, { useState } from 'react';

import { CustomInput, InputProps } from '../Input';
import { Icon } from '../Icon';

type Props = Omit<InputProps, 'type'>;

export const InputPassword: React.FC<Props> = (props) => {
  const [isVisible, setIsVisible] = useState(false);
  const isToggleVisiplePass = () => setIsVisible((prev) => !prev);

  return (
    <CustomInput
      {...props}
      icon={
        <Icon
          type={isVisible ? 'eye' : 'close-eye'}
          onClick={isToggleVisiplePass}
          className="cursor-pointer"
        />
      }
      type={isVisible ? 'text' : 'password'}
    />
  );
};
