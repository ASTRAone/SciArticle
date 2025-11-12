import React from 'react';

import { CircleIcon } from '@assets/icons';

type Props = {
  children: React.ReactNode;
};

export const AuthPageContainer: React.FC<Props> = ({ children }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen overflow-auto">
      <div className="relative">
        <div className="relative z-10">{children}</div>
        <div
          className="flex absolute left-2/4 top-2/4"
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <div>
            <div className="w-64">
              <CircleIcon color="#e4c1ff" />
            </div>
            <div className="w-96">
              <CircleIcon color="#7ce7ff" />
            </div>
          </div>
          <div className="w-64 mt-[115px]">
            <CircleIcon color="#65ffc8" />
          </div>
        </div>
      </div>
    </div>
  );
};
