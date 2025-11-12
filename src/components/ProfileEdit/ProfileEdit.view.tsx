import React, { memo, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useFormContext } from 'react-hook-form';

import { useProfileInfo } from '@src/AuthProvider';
import { useGetTematicsQuery } from '@src/redux/publication/publication';

import { useAuthorized } from '@hooks/useAuthorized';

import { CustomTypography } from '@components/_shared/Typography';
import { CustomButton } from '@components/_shared/Button';
import { InputForm } from '@components/_shared/Form/InputForm';
import { TextareaForm } from '@components/_shared/Form/TextareaForm';
import { InputFormPhone } from '@components/_shared/Form/InputFormPhone';
import { MultiSelectForm } from '@components/_shared/Form/MultiSelectForm';

type Props = {
  openEditPass: () => void;
  uploadFiles: (file: File) => void;
  isLoading: boolean;
};

const DEFAULT_AVATAR = '../../src/assets/images/avatar-empty.png';
const ACCEPTS = ['.png', '.jpg', '.jpeg'];

export const ProfileEditView: React.FC<Props> = memo(({ openEditPass, uploadFiles, isLoading }) => {
  const isAuthorized = useAuthorized();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [bg, setBg] = useState<string | ArrayBuffer | null>(null);

  const data = useProfileInfo();
  const { reset } = useFormContext();

  const { data: tematics } = useGetTematicsQuery(undefined, {
    skip: !isAuthorized,
  });

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data]);

  const navigateProfile = () => navigate(-1);

  const uploadImage = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      if (file.type.includes('jpeg') || file.type.includes('png')) {
        uploadFiles(file);
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (e) => {
          const image = new Image();
          image.src = e.target ? (e.target.result as string) : '';
          image.onload = function () {
            setBg(reader.result);
          };
        };
      } else {
        console.log('Ошибка загрузки файла: невалидный тип');
      }
    }
  }, []);

  return (
    <>
      <div className="bg-white px-[15px] pt-[20px] pb-[10px] overflow-y-auto w-full">
        <CustomTypography
          className="mb-[43px]"
          variant="h4"
        >
          {t('profile.edit.title')}
        </CustomTypography>
        <div className="flex gap-[35px]">
          <div className="shrink-0">
            <div className="max-w-[190px]">
              <img
                src={(bg as string) ?? data?.profile_picture ?? DEFAULT_AVATAR}
                alt="user-avatar"
                className="max-w-[220px] max-h-[210px] w-[190px] h-[190px] rounded-2xl mb-[12px] object-cover"
              />
              <div className="flex flex-col gap-[12px] text-center">
                <CustomTypography className="font-semibold text-lg">
                  {data?.first_name} {data?.last_name}
                </CustomTypography>
                {/* <CustomButton onChange={uploadAvatar}>{t('profile.edit.button.uploadPhoto')}</CustomButton> */}
                <label
                  htmlFor="file"
                  className="z-10 relative"
                >
                  <input
                    className="opacity-0 absolute z-10 w-[144px] h-[42px] cursor-pointer"
                    type="file"
                    name="avatar"
                    id="avatar"
                    accept={ACCEPTS.join(', ')}
                    onChange={uploadImage}
                    multiple={false}
                  />
                  <CustomButton className="text-sm w-full">
                    {t('profile.edit.button.uploadPhoto')}
                  </CustomButton>
                </label>
              </div>
              <div className="flex flex-col ml-[21px] mt-[12px]">
                <div className="flex items-center gap-[5px]">
                  <CustomTypography
                    variant="small"
                    className="font-bold text-black"
                  >
                    {data?.publications_count}
                  </CustomTypography>
                  <CustomTypography
                    variant="small"
                    className="font-normal"
                  >
                    {t('profile.info.publications')}
                  </CustomTypography>
                </div>
                <div className="flex items-center gap-[5px]">
                  <CustomTypography
                    variant="small"
                    className="font-bold text-black"
                  >
                    {data?.followers_count}
                  </CustomTypography>
                  <CustomTypography
                    variant="small"
                    className="font-normal"
                  >
                    {t('profile.info.subscriptions')}
                  </CustomTypography>
                </div>
                <div className="flex items-center gap-[5px]">
                  <CustomTypography
                    variant="small"
                    className="font-bold text-black"
                  >
                    {data?.following_count}
                  </CustomTypography>
                  <CustomTypography
                    variant="small"
                    className="font-normal"
                  >
                    {t('profile.info.subscribers')}
                  </CustomTypography>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full mt-[9.5px]">
            <div className="flex justify-between gap-[10px] mb-[15px]">
              <div className="flex gap-[10px] items-center flex-wrap">
                <MultiSelectForm
                  data={tematics}
                  dataKey="code"
                  name="topics"
                  placeholder={t('createArticle.label.subjects')}
                  containerClassName="!shadow-none !border-blue-gray-200 !text-black"
                  textField="name"
                  rules={{
                    required: true,
                  }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-[16.5px]">
              <div className="flex gap-[40px] w-full">
                <InputForm
                  readOnly
                  name="email"
                  type="email"
                  label={t('profile.edit.labels.email')}
                  disabled
                />
                <InputForm
                  name="first_name"
                  // label={t('profile.edit.labels.fullName')}
                  label="Ваше имя"
                  rules={{
                    minLength: {
                      value: 3,
                      message: 'Минимальная длина 3 символа',
                    },
                  }}
                />
                <InputForm
                  name="last_name"
                  label="Ваша фамилия"
                  // label={t('profile.edit.labels.fullName')}
                  rules={{
                    minLength: {
                      value: 3,
                      message: 'Минимальная длина 3 символа',
                    },
                  }}
                />
              </div>
              <div className="flex gap-[40px] w-full">
                <InputForm
                  name="username"
                  label={t('profile.edit.labels.nickname')}
                  rules={{
                    required: 'Требуется логин',
                    minLength: {
                      value: 3,
                      message: 'Минимальная длина 3 символа',
                    },
                  }}
                />
                <InputFormPhone
                  rules={{
                    validate: {
                      isValidPhone: (value: string) => {
                        if (!value) return;

                        const isValidLength = value.replace(/\_/gi, '').length;
                        return isValidLength >= 18 || 'Минимальная длина 10 символов';
                      },
                    },
                  }}
                  name="phone"
                  label={t('profile.edit.labels.number')}
                />
              </div>
              <div>
                <TextareaForm
                  name="bio"
                  label={t('profile.edit.labels.description')}
                  color="blue"
                  className="min-h-[147px]"
                  rules={{
                    minLength: {
                      value: 3,
                      message: 'Минимальная длина 3 символа',
                    },
                  }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between mt-[14.5px]">
              <CustomButton
                className="w-[188px] text-sm"
                onClick={openEditPass}
              >
                {t('profile.edit.button.changePassword')}
              </CustomButton>
              <div className="flex items-center gap-[10px]">
                <CustomButton
                  variant="filled"
                  color="light-blue"
                  className="w-[128px]"
                  type="submit"
                  form="ProfileEdit"
                  isLoading={isLoading}
                  disabled={isLoading}
                >
                  {t('common.accept')}
                </CustomButton>
                <CustomButton
                  className="w-[128px]"
                  onClick={navigateProfile}
                >
                  {t('common.close')}
                </CustomButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
});

ProfileEditView.displayName = 'ProfileEditView';
