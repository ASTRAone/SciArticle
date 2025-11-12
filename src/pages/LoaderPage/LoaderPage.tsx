import React from 'react';

import { CustomSpinner } from '@components/_shared/Spinner';

import { LogoIcon } from '@assets/icons';

export const LoaderPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="w-[242px]">
        <div className="w-52 h-36 mb-8">
          <LogoIcon />
        </div>
        <div className="flex justify-center">
          <CustomSpinner
            className="w-[80px] h-[80px] text-sub-primary-100"
            color="blue"
          />
        </div>
      </div>
    </div>
  );
};
