import React, { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useProfileInfo } from '@src/AuthProvider';

import { usePopupControls } from '@hooks/usePopupControls';

import { CustomTypography } from '@components/_shared/Typography';
// import { VerificationBlock } from '@components/_shared/VerificationBlock';
import { Subjects } from '@components/Profile/components/Subjects';
import { CustomButton } from '@components/_shared/Button';
import { Icon } from '@components/_shared/Icon/Icon';
import { CardBtnProps } from '@components/Profile/Profile';
// import { CustomTooltip } from '@components/_shared/Tooltip';

import { CustomTooltip } from '@components/_shared/Tooltip';

import { ModalEditWallpaper } from './ModalEditWallpaper';

type Props = {
  cardBtn: CardBtnProps[];
  // TODO изменить возвращаемый тип на джинейрик
  onClickBtn: (value: string) => void;
  isMyProfile?: boolean;
};

const DEFAULT_BG = '../../src/assets/images/bg-profile-1.png';
const DEFAULT_AVATAR = '../../src/assets/images/avatar-empty.png';

export const ProfileCard: React.FC<Props> = memo(({ cardBtn, onClickBtn, isMyProfile = true }) => {
  const { isOpened, openPopup, closePopup } = usePopupControls();

  const profile = useProfileInfo();

  const INFO_SUBSCRIBES = [
    {
      id: 'subscribes',
      text: 'подписок',
      count: profile?.following_count,
    },
    {
      id: 'subcribeds',
      text: 'подписчиков',
      count: profile?.followers_count,
    },
    {
      id: 'publications',
      text: 'публикаций',
      count: profile?.publications_count,
    },
  ];

  const { openPopup: openPopupSciences } = usePopupControls();
  const [bgUrl, setBgUrl] = useState<string>(DEFAULT_BG);
  const { t } = useTranslation();

  const handleClickBtn = (value: 'edit' | 'subscriptions' | 'subscribe' | 'message') => {
    return () => {
      onClickBtn(value);
    };
  };

  const openEditWallpaper = () => openPopup();

  return (
    <>
      <div className="rounded-2xl bg-white relative">
        <div
          className="h-[168px] rounded-t-2xl mb-[11px] !bg-no-repeat !bg-cover"
          style={{
            background: `url(${bgUrl})`,
          }}
        />
        <div className="px-[15px] pb-[10px] h-[140px]">
          {/* <Line className="border-t-8 rounded-2xl border-primary-alert-hover-50 mb-[11px]" /> */}
          <div className="ml-auto flex justify-between ">
            <div className="flex gap-[10px] w-full">
              <div className="flex flex-col gap-[7px] min-w-[220px] pt-[48px]">
                {cardBtn.map(({ value, label, ...rest }) => (
                  <CustomButton
                    {...rest}
                    className="text-sm"
                    key={value}
                    onClick={handleClickBtn(value)}
                  >
                    {t(label)}
                  </CustomButton>
                ))}
              </div>
              <div className="flex gap-[10px] items-start w-full">
                <div className="ml-[10px] flex flex-col gap-[15px] w-full">
                  <div className="flex gap-[18px] items-center">
                    <CustomTypography
                      className="text-black"
                      variant="h3"
                    >
                      {profile?.first_name} {profile?.last_name}
                    </CustomTypography>
                    {/* <div className="flex gap-[5px]">
                      <VerificationBlock
                        meta="id"
                        className="bg-green-100"
                      />
                      <VerificationBlock
                        meta="sa"
                        className="bg-dark-primary-100 text-[10px] font-semibold pr-[1px]"
                      />
                    </div> */}
                  </div>
                  <CustomTypography className="text-black leading-normal">
                    {profile?.bio}
                  </CustomTypography>
                </div>
                <div className="mt-[8px] max-w-[300px] min-w-[250px] max-h-[92px]">
                  <div className="flex flex-wrap justify-end gap-[10px]">
                    <div className="flex gap-5">
                      {INFO_SUBSCRIBES.map(({ id, text, count }) => (
                        <div
                          className="flex"
                          key={id}
                        >
                          <div>
                            <div className="text-lg font-bold flex justify-center">{count}</div>
                            <div className="text-xs text-gray-400">{text}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-[8px] max-w-[300px] max-h-[92px]">
                      {profile?.topics && profile?.topics?.length >= 4 ? (
                        <div className="flex items-center flex-wrap gap-[10px]">
                          {profile?.topics?.slice(0, 4).map(({ name }, index) => (
                            <Subjects
                              key={index}
                              text={name}
                            />
                          ))}
                          <CustomTooltip
                            className="bg-white !border-2"
                            placement="bottom-end"
                            content={
                              <div className="w-[300px]">
                                <CustomTypography
                                  color="white"
                                  className="text-xs font-medium"
                                >
                                  {profile?.topics?.slice(4).map(({ name }, index) => (
                                    <Subjects
                                      key={index}
                                      text={name}
                                      className="!bg-white"
                                    />
                                  ))}
                                </CustomTypography>
                              </div>
                            }
                          >
                            {profile && profile.topics ? (
                              <Icon
                                type="dots"
                                className="cursor-pointer"
                                onClick={openPopupSciences}
                              />
                            ) : null}
                          </CustomTooltip>
                        </div>
                      ) : (
                        <div className="flex items-center flex-wrap gap-[10px]">
                          {profile?.topics?.map(({ name }, index) => (
                            <Subjects
                              key={index}
                              text={name}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TODO: убрано SA2-46 - убрать кнопку загрузки и требования к загружаемому файлу из окна смены бэкграунда, тк файл загрузить нельзя */}
        {/* {isMyProfile && (
          <div
            className="absolute cursor-pointer top-[8px] right-[15px] bg-black rounded-full p-[6px]"
            onClick={openEditWallpaper}
          >
            <Icon
              type="pencil"
              size="xxs"
              className="text-white"
            />
          </div>
        )} */}

        <div className="absolute top-[10px] left-[15px] w-[220px] h-[210px]">
          <img
            src={profile?.profile_picture ?? DEFAULT_AVATAR}
            alt="Author"
            className="w-[220px] h-[210px] bg-cover rounded-xl object-cover"
          />
        </div>
      </div>
      {isOpened && (
        <ModalEditWallpaper
          isOpen={isOpened}
          closeModal={closePopup}
          onClick={setBgUrl}
        />
      )}
    </>
  );
});

ProfileCard.displayName = 'ProfileCard';
