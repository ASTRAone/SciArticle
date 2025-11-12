import React, { useState } from 'react';

import { useProfileInfo } from '@src/AuthProvider';
import { useUpdateProfileMutation } from '@src/redux/profile/profile';
import { Tematic, useGetTematicsQuery } from '@src/redux/publication/publication';
import { useAppSelector } from '@src/redux/store';
import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { CustomTooltip } from '@components/_shared/Tooltip';

import { CustomButton } from '../Button';
import { CustomModal } from '../CustomModal';
import { Icon } from '../Icon/Icon';
import { LinkButton } from '../LinkButton';
import { CustomSpinner } from '../Spinner';
import { CustomTypography } from '../Typography';

type Props = {
  open: boolean;
  onClose: () => void;
};

export const ModalTematics: React.FC<Props> = ({ open, onClose }) => {
  const token = useAppSelector((store) => store.auth.access_token);
  const { data: tematics } = useGetTematicsQuery(undefined, {
    skip: !token,
  });
  const [updateProfile, { isLoading: isLoadingUpdateProfile }] = useUpdateProfileMutation();
  const profile = useProfileInfo();

  const classNameIcon = 'cursor-pointer w-[15px] h-[15px]';

  const [values, setValues] = useState<Tematic[]>([]);

  const onCompleteChooseTopics = async () => {
    if (profile) {
      const formData = new FormData();

      const formedTopics = values.map((item) => {
        return { code: item.code, name: item.name };
      });

      const mutationData = {
        profile_data: {
          username: profile.username ?? null,
          first_name: profile.first_name ?? null,
          last_name: profile.last_name ?? null,
          email: profile.email ?? null,
          phone: profile.phone ?? null,
          bio: profile.bio ?? null,
          topics: formedTopics ?? [],
        },
      };

      formData.append('profile_data', JSON.stringify(mutationData.profile_data));
      await updateProfile(formData as any);
      onClose();
    }
  };

  const toggleValue = (tematic: Tematic) => {
    const isNotUnique = values.find((v) => v.code === tematic.code);

    if (isNotUnique) {
      const newTematics = values.filter((v) => v.code !== tematic.code);
      setValues(newTematics);
    } else {
      setValues((prev) => [...prev, tematic]);
    }
  };

  return (
    <CustomModal
      open={open}
      closeModal={onClose}
      classNameContainer="p-[20px] w-[720px] z-[1]"
      title="Выберите интересные темы"
      // subTitle="Это необходимо, чтобы корректно работал поиск нужных вам публикаций"
      classNameTitle=""
    >
      <div>
        <div className="flex flex-wrap gap-[15px] mt-[30px] justify-start">
          {tematics ? (
            tematics?.map((item) => {
              const isActive = values.find((v) => v.code === item.code);
              return (
                <CustomButton
                  key={item.code}
                  onClick={() => toggleValue(item)}
                  color={`${isActive ? 'blue' : 'light-blue'}`}
                  variant="filled"
                  className={`${
                    isActive
                      ? 'shadow-none text-sm bg-blue-600 text-white hover:shadow-none'
                      : 'shadow-none bg-sub-primary-100 text-black text-sm hover:shadow-none hover:bg-blue-600 hover:text-white'
                  }`}
                >
                  {item.name}
                  <CustomTooltip
                    key={item.code}
                    className="bg-white border-2"
                    placement="bottom-start"
                    content={
                      <div className="w-[200px] z-[9999]">
                        <CustomTypography
                          color="black"
                          className="text-xs font-medium"
                        >
                          {item.description}
                        </CustomTypography>
                      </div>
                    }
                  >
                    <Icon
                      type="info"
                      className={
                        isActive
                          ? `${classNameIcon} hover:text-white`
                          : `${classNameIcon} hover:text-black`
                      }
                    />
                  </CustomTooltip>
                </CustomButton>
              );
            })
          ) : (
            <div className="w-full text-center">
              <CustomSpinner
                className="h-[50px] text-sub-primary-100 flex justify-center items-baseline w-full"
                color="blue"
              />
            </div>
          )}
        </div>

        <div className="flex flex-col items-center">
          {tematics
            ? values.length < 1 && (
                <CustomTypography className="mt-[5px]">
                  Нужно выбрать как минимум еще {1 - values.length}
                </CustomTypography>
              )
            : null}

          <CustomButton
            disabled={values.length < 1 || isLoadingUpdateProfile}
            isLoading={isLoadingUpdateProfile}
            variant="outlined"
            onClick={onCompleteChooseTopics}
            className={
              values.length < 1
                ? 'mt-[10px] mb-[10px] disabled:bg-gray-200 disabled:text-sm disabled: text-gray-100'
                : 'mt-[10px] mb-[10px] disabled:bg-gray-600'
            }
          >
            Завершить
          </CustomButton>
          <LinkButton
            to={`/${ScreenRoute.FEED}`}
            onClick={onClose}
          >
            <CustomTypography className="text-xs">Перейти к ленте</CustomTypography>
          </LinkButton>
        </div>
      </div>
    </CustomModal>
  );
};
