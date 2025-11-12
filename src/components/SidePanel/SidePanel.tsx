import React, { useState } from 'react';
import { To } from 'react-router-dom';

import { StorageService } from '@services/StorageService';

import { CustomCard, CustomCardProps } from '@components/_shared/Card';
import { PanelList } from '@components/_shared/PanelList';
import { IconTypes } from '@components/_shared/Icon/IconsDictionary';
import { Icon } from '@components/_shared/Icon';
import { CustomTypography } from '@components/_shared/Typography';
import { LinkButton } from '@components/_shared/LinkButton';

import { AdminIcon, LogoIcon } from '@assets/icons';
import agreementsPDF from '@assets/files/agreements.pdf';
import politicsPDF from '@assets/files/politics.pdf';

import { MenuItem } from './components/MenuItem';

type Props = Partial<CustomCardProps>;

export type Menu = {
  label: string;
  iconType: IconTypes;
  to: To;
};

export const USER_MENU: Menu[] = [
  {
    label: 'Моя страница',
    iconType: 'user-profile',
    to: 'profile',
  },
  {
    label: 'Главная',
    iconType: 'main',
    to: 'articles',
  },
  {
    label: 'Подписки',
    iconType: 'subscriptions',
    to: 'subscriptions',
  },
  // {
  //   label: 'Чат',
  //   iconType: 'chat',
  //   to: 'chat',
  // },
  {
    label: 'Сохранённое',
    iconType: 'favorite',
    to: 'favorites',
  },
  // {
  //   label: 'Техподдержка',
  //   iconType: 'support',
  //   to: 'support',
  // },
];

const ADMIN_MENU: Menu[] = [
  {
    label: 'Публикации',
    iconType: 'user-profile',
    to: 'publications',
  },
  {
    label: 'Премодерация',
    iconType: 'main',
    to: 'premoderation',
  },
  {
    label: 'Пользователи',
    iconType: 'main',
    to: 'users',
  },
  // {
  //   label: 'Пользователи',
  //   iconType: 'subscriptions',
  //   to: '#',
  // },
  // {
  //   label: 'Техподдержка',
  //   iconType: 'chat',
  //   to: 'techsupport',
  // },
  // {
  //   label: 'Информация',
  //   iconType: 'favorite',
  //   to: '#',
  // },
  // {
  //   label: 'Политики',
  //   iconType: 'support',
  //   to: '#',
  // },
  // {
  //   label: 'Удаленные',
  //   iconType: 'favorite',
  //   to: '#',
  // },
  // {
  //   label: 'О проекте',
  //   iconType: 'support',
  //   to: '#',
  // },
];

const storage = StorageService.getInstance();

export const SidePaneL: React.FC<Props> = ({ ...rest }) => {
  const [active, setActive] = useState(storage.getItem('menuActive') || USER_MENU[1].to);
  const [isAdmin, setIsAdmin] = useState(false);
  // смена режима
  const [policies] = useState(false);

  // const navigate = useNavigate();

  const onClick = (link: To) => {
    return () => {
      storage.setItem('menuActive', link);
      setActive(link);
    };
  };

  return (
    <div className="w-60 flex flex-col gap-3.5">
      <CustomCard
        {...rest}
        className="pt-7 shadow-none w-60"
        style={{ borderTopRightRadius: 0 }}
      >
        {policies && (
          <MenuItem
            key="okay-change"
            to="#"
            label="Сменить режим"
            iconType="chat"
            onClick={() => setIsAdmin((prev) => !prev)}
          />
        )}
        <div className="flex justify-center p-8">{isAdmin ? <AdminIcon /> : <LogoIcon />}</div>
        <PanelList className="flex p-0 pr-px gap-1">
          {(isAdmin ? ADMIN_MENU : USER_MENU).map(({ label, iconType, to }, index) => {
            const activeItem = active === to;
            const isFirst = index === 0;
            return (
              <MenuItem
                key={iconType}
                to={to}
                label={label}
                iconType={iconType}
                isFirst={!isAdmin && isFirst}
                isActive={activeItem}
                onClick={onClick(to)}
              />
            );
          })}
        </PanelList>
        {!isAdmin && (
          <div className="flex flex-col gap-0.5 mt-3 border-t-2 mx-0.5 pt-2.5 pb-2.5  ">
            <a
              href={politicsPDF}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              <CustomTypography className="text-xs pl-5">
                Политика конциденциальности
              </CustomTypography>
            </a>
            <a
              href={agreementsPDF}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              <CustomTypography className="text-xs pl-5">
                Пользовательское соглашение
              </CustomTypography>
            </a>
            <LinkButton
              to="https://t.me/SciManager"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              <CustomTypography className="text-xs pl-5">Служба поддержки</CustomTypography>
            </LinkButton>
          </div>
        )}
      </CustomCard>

      {!isAdmin && (
        <div className="bg-white py-2.5 rounded-2xl flex flex-col justify-center items-center gap-1.5">
          <div className="flex gap-3.5 items-center">
            <Icon
              type="habr"
              className="text-light-blue-600"
              size="xxl"
            />
            <CustomTypography className="uppercase text-base">новая публикация</CustomTypography>
          </div>
          <CustomTypography className="text-xs font-medium pl-4">
            Вышел сайт SciArticle, зацените и оставьте отзывы, плиз!
          </CustomTypography>
        </div>
      )}
      {!isAdmin && (
        <div className="flex justify-center bg-white rounded-2xl py-2.5 gap-5">
          <LinkButton
            to="https://vk.com/sciarticle_channel"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon
              type="vk"
              size="xxxl"
              className="text-light-blue-50 hover:text-light-blue-600 transition-colors ease-linear"
            />
          </LinkButton>
          <LinkButton
            to="https://t.me/SciArticleChannel"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon
              type="telegram"
              size="xxxl"
              className="text-light-blue-50 hover:text-light-blue-500 transition-colors ease-linear"
            />
          </LinkButton>
          <LinkButton
            to="https://habr.com/ru/users/d_bratskikh/publications/articles/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon
              type="habr"
              size="xxxl"
              className="text-light-blue-50 hover:text-light-blue-600 transition-colors ease-linear"
            />
          </LinkButton>
        </div>
      )}
    </div>
  );
};
