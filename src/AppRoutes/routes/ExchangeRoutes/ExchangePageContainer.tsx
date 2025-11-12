import React from 'react';

import { useAuthorized } from '@hooks/useAuthorized';

import { NavBarPage } from '@components/NavBarPage';
import { SidePaneL } from '@components/SidePanel';

type Props = {
  children: React.ReactNode;
};

export const ExchangePageContainer: React.FC<Props> = ({ children }) => {
  const isAuthorized = useAuthorized();
  return (
    <div className={`flex max-w-[107.8rem] m-auto ${!isAuthorized ? 'max-w-[1210px] m-auto' : ''}`}>
      {isAuthorized && (
        <div>
          <SidePaneL />
        </div>
      )}

      <div className="w-full">
        <NavBarPage />
        <div className="pt-5 pl-5">{children}</div>
      </div>
    </div>
  );
};
