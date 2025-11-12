import React from 'react';

import { Popover, PopoverContent, PopoverHandler, PopoverProps } from '@material-tailwind/react';

type Props = PopoverProps & {
  trigger: React.ReactNode;
  className?: string;
  classNameContent?: string;
  placeholder?: string;
  closeLiveMouse?: boolean;
  isOpened?: boolean;
  openPopup?: () => void;
  closePopup?: () => void;
};

export const Popup: React.FC<Props> = ({
  trigger,
  className,
  classNameContent,
  children,
  placeholder,
  closeLiveMouse = true,
  isOpened,
  closePopup,
  openPopup,
  ...rest
}) => {
  const triggers = {
    onMouseEnter: closeLiveMouse ? () => openPopup?.() : undefined,
    // onMouseDown: closeLiveMouse ? () => closePopup() : undefined,
    onMouseLeave: closeLiveMouse ? () => closePopup?.() : undefined,
  };

  return (
    <div className={`w-fit ${className}`}>
      <Popover
        {...rest}
        open={isOpened}
        handler={openPopup}
      >
        <PopoverHandler>
          <div>{trigger}</div>
        </PopoverHandler>
        <PopoverContent
          {...triggers}
          placeholder={placeholder}
          className={classNameContent}
        >
          {children}
        </PopoverContent>
      </Popover>
    </div>
  );
};
