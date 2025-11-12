import React, { useContext, useEffect } from 'react';

import { IProfileResponse, useProfileInfoQuery, utilsProfileApi } from './redux/profile/profile';
import { useAppSelector } from './redux/store';

type Props = {
  children: React.ReactNode;
};

const AuthContext = React.createContext<IProfileResponse | undefined>(undefined);

export const AuthProvider: React.FC<Props> = ({ children }) => {
  const { access_token } = useAppSelector((store) => store.auth);

  const { data: profileInfo, refetch } = useProfileInfoQuery(undefined, {
    skip: !access_token,
    refetchOnMountOrArgChange: !!access_token,
  });

  useEffect(() => {
    if (access_token) {
      refetch();
    }

    return () => {
      utilsProfileApi.resetApiState();
    };
  }, [access_token]);

  return <AuthContext.Provider value={profileInfo}>{children}</AuthContext.Provider>;
};

export const useProfileInfo = (): IProfileResponse | undefined => useContext(AuthContext);
