import { useAppSelector } from '@src/redux/store';

export const useAuthorized = () => {
  const { access_token } = useAppSelector((store) => store.auth);
  return !!access_token;
};
