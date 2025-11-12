// import { useNavigate } from 'react-router-dom';

// import { pathPage } from '@utils/constants';

import { StorageService } from '@services/index';

const storage = StorageService.getInstance();

const useInitial = () => {
  // const navigate = useNavigate();
  const activeMenuLink = storage.getItem('activeMenu');
  // useEffect(() => {
  //   if (activeMenuLink) {
  //   }
  // }, [activeMenuLink]);
};

export { useInitial };
