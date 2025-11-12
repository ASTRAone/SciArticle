import React, { memo, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { Tematic } from '@src/redux/publication/publication';
import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { useResizeHeight } from '@hooks/useResizeHeigth';

import { CustomButton } from '@components/_shared/Button';
import { InputForm } from '@components/_shared/Form/InputForm';
import { MultiSelectForm } from '@components/_shared/Form/MultiSelectForm';
import { TextareaForm } from '@components/_shared/Form/TextareaForm';
import { Icon } from '@components/_shared/Icon';
import { LinkButton } from '@components/_shared/LinkButton';
import { CustomTypography } from '@components/_shared/Typography';

type Props = {
  tematics?: Tematic[];
  isLoading: boolean;
  postBg: string | ArrayBuffer | null;
  goBack: () => void;
  onChangeIsPublic: (value: boolean) => void;
  editPostBg: (src: string | ArrayBuffer | null) => void;
  onUploadBackground: (value: File) => void;
};

export type PropsKeywordsData = {
  id: number;
  label: string;
};

export const CreatePostView: React.FC<Props> = memo(
  ({ goBack, onChangeIsPublic, onUploadBackground, tematics, isLoading, postBg, editPostBg }) => {
    const { height } = useResizeHeight();
    const { t } = useTranslation();

    const handleOnChangeIsPublic = (value: boolean) => {
      return () => {
        onChangeIsPublic?.(value);
      };
    };

    const optionsKeywords = useMemo(
      () =>
        tematics
          ? tematics.map((tematic) => ({
              id: tematic.code,
              label: tematic.name,
            }))
          : [],
      [tematics],
    );

    const clearPosterImg = () => {
      editPostBg('');
    };

    const handleEditPostBg = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        const file = e.target.files[0];
        onUploadBackground(file);
        if (file.type.includes('jpeg') || file.type.includes('png')) {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = (e) => {
            const image = new Image();
            image.src = e.target ? (e.target.result as string) : '';
            image.onload = function () {
              editPostBg(reader.result);
            };
          };
        } else {
          console.log('Ошибка загрузки файла: невалидный тип');
        }
      }
    }, []);

    return (
      <div
        className="w-full mt-[26px] overflow-y-auto pr-[10px]"
        style={{ height: `${height - 140}px` }}
      >
        <div className="w-full pb-[46px] bg-white rounded-lg">
          <div className="px-[40px] py-[15px] bg-sub-primary-200 flex items-center gap-[16px] mb-[32px] rounded-t-lg">
            <LinkButton to={`/${ScreenRoute.FEED}`}>
              <Icon
                type="arrow-left"
                size="sm"
                className="cursor-pointer"
              />
            </LinkButton>

            <CustomTypography
              variant="h4"
              className="leading-none"
            >
              {t('createPost.title.createPost')}
            </CustomTypography>
          </div>
          <div className="px-[32px]">
            <InputForm
              name="name"
              label={t('createPost.label.namePost')}
              rules={{
                required: true,
              }}
            />
          </div>
          <div className="mt-[34px] px-[32px] flex gap-[33px] mb-[21px]">
            <div className="flex flex-col gap-[28px] w-full">
              <TextareaForm
                rules={{
                  required: true,
                }}
                name="description"
                label={t('createPost.label.descriptionPost')}
                className="!h-[158px]"
                color="blue"
              />
              <MultiSelectForm
                data={optionsKeywords}
                dataKey="id"
                name="tematics"
                placeholder={t('createPost.label.tematics')}
                containerClassName="!shadow-none !border-blue-gray-200 px-[20px] py-[5px]"
                textField="label"
                rules={{
                  required: true,
                }}
              />
            </div>
            <div className="bg-sub-primary-200 w-[212px] max-h-[236px] rounded-lg flex justify-center items-center cursor-pointer border border-dark-primary-100 relative shrink-0">
              {!postBg ? (
                <label
                  htmlFor="file"
                  className="w-full h-full cursor-pointer flex justify-center items-center"
                >
                  <input
                    type="file"
                    onChange={(e) => handleEditPostBg(e)}
                    className="absolute -z-10 w-0"
                    id="file"
                    accept=".png, .jpg, .jpeg"
                  />
                  <Icon
                    type="camera"
                    className="text-white w-[70px] h-[54px]"
                  />
                </label>
              ) : (
                <div className="relative h-full w-full">
                  <img
                    src={postBg as string}
                    alt=""
                    className="w-[212px] h-[234px] rounded-lg"
                  />
                  <Icon
                    type="close"
                    onClick={clearPosterImg}
                    className="cursor-pointer absolute top-0 -right-6"
                  />
                </div>
              )}
            </div>
          </div>
          <div className="px-[40px] py-[15px] bg-gradient-to-r from-sub-primary-100 mb-[33px]">
            <CustomTypography
              variant="h4"
              className="leading-none"
            >
              {t('createPost.title.textPost')}
            </CustomTypography>
          </div>
          <div className="px-[32px] mb-[76px]">
            <TextareaForm
              rules={{
                required: true,
              }}
              name="fullText"
              id="fullText"
              label={t('createPost.label.textPost')}
              className="!h-[267px]"
              color="blue"
            />
          </div>
          <div className="px-[32px] flex items-center justify-between gap-[24px]">
            <div className="flex items-center gap-[24px]">
              <CustomButton
                color="light-blue"
                variant="filled"
                className="h-[44px] w-[165px]"
                onClick={handleOnChangeIsPublic(true)}
                type="submit"
                isLoading={isLoading}
                disabled={isLoading}
              >
                {t('common.publish')}
              </CustomButton>
              <CustomButton
                className="h-[44px] w-[165px]"
                onClick={goBack}
              >
                {t('common.cancel')}
              </CustomButton>
            </div>
            <CustomButton
              className="h-[44px] w-[165px]"
              onClick={handleOnChangeIsPublic(false)}
              type="submit"
              isLoading={isLoading}
              disabled={isLoading}
            >
              {t('createPost.button.putOff')}
            </CustomButton>
          </div>
        </div>
      </div>
    );
  },
);

CreatePostView.displayName = 'CreatePostView';
