import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { CustomModal } from '@components/_shared/CustomModal';
import { CustomTypography } from '@components/_shared/Typography';
import { CustomCarousel } from '@components/_shared/CustomCarousel';
import { IconTypes } from '@components/_shared/Icon/IconsDictionary';
import { Icon } from '@components/_shared/Icon';
import { CustomButton } from '@components/_shared/Button';

type DefaultWallaper = {
  className?: string;
  src: string;
};

type UploadImg = {
  iconType: IconTypes;
  label: string;
};

type Props = {
  isOpen: boolean;
  closeModal: () => void;
  onClick?: (src: string) => void;
};

const MAX_SIZE_IMG = 5 * 1024 * 1024;
const MIN_WIDTY_IMG = 1145;
const MIN_HEIGHT_IMG = 168;

export const ModalEditWallpaper: React.FC<Props> = ({ isOpen, closeModal, onClick }) => {
  const { t } = useTranslation();
  const DEFAULT_WALLPAPER: DefaultWallaper[] = useMemo(
    () => [
      {
        className: 'w-[75px] h-[56px] cursor-pointer bg-no-repeat bg-cover',
        src: '../../src/assets/images/bg-profile-1.png',
      },
      {
        className: 'w-[75px] h-[56px] cursor-pointer bg-no-repeat bg-cover',
        src: '../../src/assets/images/bg-profile-2.png',
      },
      {
        className: 'w-[75px] h-[56px] cursor-pointer bg-no-repeat bg-cover',
        src: '../../src/assets/images/bg-profile-3.png',
      },
    ],
    [],
  );

  const RULES_UPLOAD_IMG: UploadImg[] = useMemo(
    () => [
      {
        iconType: 'warning',
        label: 'Минимальное разрешение 1145х168',
      },
      {
        iconType: 'warning',
        label: 'Формат jpg, png',
      },
      {
        iconType: 'warning',
        label: 'После загрузки ваше изображение сохранится',
      },
      {
        iconType: 'warning',
        label: 'Размер файла не больше 5мб',
      },
    ],
    [],
  );

  const [activeWallparer, setActiveWallparer] = useState(DEFAULT_WALLPAPER[0].src);

  const editWallpaper = (src: string) => {
    return () => {
      onClick?.(src);
      setActiveWallparer(src);
    };
  };

  const uploadWallpaper = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      if ((file.type.includes('jpeg') || file.type.includes('png')) && MAX_SIZE_IMG >= file.size) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (e) => {
          const image = new Image();
          image.src = e.target ? (e.target.result as string) : '';
          image.onload = function () {
            const width = image.width;
            const height = image.height;
            if (MIN_WIDTY_IMG <= width && MIN_HEIGHT_IMG <= height) {
              // TODO: сделать запрос на сервер
              console.log('up');
            }
          };
        };
      }
    }
  }, []);

  return (
    <CustomModal
      open={isOpen}
      closeModal={closeModal}
    >
      <div className="pt-[29px] px-[55px] pb-[34px] bg-sub-primary-100 border-b border-dark-primary-disabled-100">
        <CustomTypography
          variant="h4"
          className="mb-[26px]"
        >
          {t('profile.addWallpaperPopup.text.change')}
        </CustomTypography>
        <div>
          <CustomCarousel>
            <div className="flex gap-[25px] justify-center">
              {DEFAULT_WALLPAPER.map(({ src, className }, index) => {
                const alt = `${index + 1}`;
                const active = src === activeWallparer;
                return (
                  <img
                    key={src}
                    src={src}
                    alt={alt}
                    className={`border ${className} ${
                      active ? 'border-primary-100' : 'border-transparent'
                    }`}
                    onClick={editWallpaper(src)}
                  />
                );
              })}
            </div>
          </CustomCarousel>
        </div>
      </div>
      <div className="mt-[17px] pb-[17px]">
        <CustomTypography
          variant="h4"
          className="mb-[17px] text-center"
        >
          {t('profile.addWallpaperPopup.text.uploadFile')}
        </CustomTypography>
        <div className="px-[80px]">
          {RULES_UPLOAD_IMG.map(({ iconType, label }, index) => {
            const isLast = index === RULES_UPLOAD_IMG.length - 1;
            return (
              <div
                key={index}
                className={`flex gap-[6px] items-center ${isLast ? '' : 'mb-[6px]'}`}
              >
                <Icon
                  className="text-dark-primary-disabled-150"
                  type={iconType}
                  size="sm"
                />
                <CustomTypography className="text-dark-primary-disabled-150 text-xs">
                  {t(label)}
                </CustomTypography>
              </div>
            );
          })}
        </div>
        <div className="flex justify-center mt-[20px]">
          <label
            htmlFor="file"
            className="z-10 relative"
          >
            <input
              className="opacity-0 absolute z-10 w-[144px] h-[42px] cursor-pointer"
              type="file"
              name="file"
              id="file"
              onChange={uploadWallpaper}
            />
            <CustomButton
              variant="filled"
              color="light-blue"
              className="w-[144px] relative -z-10"
            >
              {t('profile.addWallpaperPopup.button.upload')}
            </CustomButton>
          </label>
        </div>
      </div>
    </CustomModal>
  );
};
