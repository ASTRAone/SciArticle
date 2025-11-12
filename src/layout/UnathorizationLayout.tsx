import React from 'react';

type Props = {
  children: React.ReactElement;
};

export const UnathorizationLayout: React.FC<Props> = ({ children }) => {
  // const isAuth = useAuthorized();
  // const navigate = useNavigate();
  // useEffect(() => {
  //   if (!isAuth) {
  //     navigate(`/${MainRoute.UN_EXCHANGE}/${ScreenRoute.ARTICLE_FEED}`);
  //   } else {
  //     navigate(`/${MainRoute.EXCHANGE}/${ScreenRoute.ARTICLE_FEED}`);
  //   }
  // }, [isAuth]);

  return <div>{children}</div>;
};
