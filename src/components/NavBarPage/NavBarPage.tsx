import React, { ChangeEvent, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { MainRoute, ScreenRoute } from '@src/types/Screen.routes.enum';
import { useAppDispatch, useAppSelector } from '@src/redux/store';
import { changeSearch } from '@src/redux/publication/publication.slice';

import { useAuthorized } from '@hooks/useAuthorized';

import { CustomNavBar } from '@components/_shared/NavBar';
import { CustomInput } from '@components/_shared/Input';
import { Icon } from '@components/_shared/Icon';
import { NavBarPopup } from '@components/NavBarPopup/NavBarPopup';
import { LinkButton } from '@components/_shared/LinkButton';
import { CustomTypography } from '@components/_shared/Typography';
import { NavBarNotitficationPopup } from '@components/NavBarNotitficationPopup';

export const NavBarPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const isAuthorized = useAuthorized();

  const { searchText } = useAppSelector((store) => store.publicationSlice);

  useEffect(() => {
    dispatch(changeSearch(''));
  }, [location.pathname]);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    dispatch(changeSearch(value));
  };

  return (
    <CustomNavBar
      className={`flex ${
        isAuthorized ? 'pl-[86px] pr-[60px]' : 'pl-[10px] pr-[10px]'
      } text-black rounded-l-none rounded-r-xl items-center justify-between shadow-none bg-opacity-100`}
      fullWidth
    >
      <div
        className={`w-full ${
          isAuthorized ? 'max-w-screen-lg' : 'flex items-center justify-between gap-[40px]'
        } `}
      >
        {!isAuthorized && (
          <>
            <Icon
              type="logo"
              className="w-[70px]"
            />
            <LinkButton to={`${ScreenRoute.ARTICLE_FEED_UN_LOGIN}`}>
              <CustomTypography variant="small">Ленты</CustomTypography>
            </LinkButton>
            <LinkButton
              to="https://t.me/SciManager"
              target="_blank"
              rel="noopener noreferrer"
            >
              <CustomTypography variant="small">Контакты</CustomTypography>
            </LinkButton>
          </>
        )}

        <CustomInput
          onChange={onChange}
          value={searchText}
          labelProps={{
            className: 'hidden',
          }}
          className="!border border-blue-gray-200 !border-t-blue-gray-200 focus:!border--blue-500 focus:!border-t-blue-500"
          icon={
            <Icon
              type="search"
              size="sm"
              className="blue-gray-900"
            />
          }
          placeholder="Поиск..."
        />
      </div>
      <div className="flex items-center gap-8">
        {isAuthorized ? (
          <div className="flex items-center gap-8">
            {/* <Icon
              type="person"
              className="cursor-pointer"
            /> */}
            {/* <Icon
              type="heart"
              className="cursor-pointer"
            /> */}
            <NavBarNotitficationPopup />
            <NavBarPopup />
          </div>
        ) : (
          <LinkButton
            color="light-blue"
            to={`/${MainRoute.AUTH}/${ScreenRoute.LOGIN}`}
            className={`${!isAuthorized ? 'ml-[20px]' : ''}`}
          >
            <CustomTypography variant="small">Войти</CustomTypography>
          </LinkButton>
        )}
      </div>
    </CustomNavBar>
  );
};
