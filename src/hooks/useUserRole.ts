import { useAppSelector } from '@src/redux/store';

export const useUserRole = () => {
  const { role } = useAppSelector((store) => store.auth);
  return { role };
};
