import React from 'react';

import { CustomButton } from '../Button';
import { CustomTypography } from '../Typography';
import { Icon } from '../Icon';

type Props = {
  title: string;
  comment: string;
  buttonText: string;
  onButtonClick: () => void;
};

const GeneralAppErrorMessage: React.FC<Props> = ({ comment, buttonText, onButtonClick, title }) => {
  return (
    <div className="flex flex-col w-full h-full items-center justify-center bg-white">
      <div className="icon">
        <Icon
          type="warning-general"
          className="w-[160px] h-[160px]"
          style={{
            color: '#2F80ED',
          }}
        />
      </div>
      <div className="flex flex-col text-center max-w-lg items-center">
        <CustomTypography
          variant="h2"
          color="black"
          className="title"
        >
          {title}
        </CustomTypography>
        <CustomTypography
          color="black"
          variant="h5"
          className="mt-[16px] mb-[32px]"
        >
          {comment}
        </CustomTypography>
        <CustomButton
          className="w-fit"
          onClick={onButtonClick}
        >
          {buttonText}
        </CustomButton>
      </div>
    </div>
  );
};

export { GeneralAppErrorMessage };
