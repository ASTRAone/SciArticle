import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import pdfToText from 'react-pdftotext';

import { useProfileInfo } from '@src/AuthProvider';
import { useLazyDownloadFileQuery, useLazyGetMetaDoiQuery } from '@src/redux/article/article';
import {
  Tematic,
  useLazyGetTextFromAiQuery,
  useLazyPostTextToAiQuery,
} from '@src/redux/publication/publication';
import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { useResizeHeight } from '@hooks/useResizeHeigth';

import { CustomButton } from '@components/_shared/Button';
import { CustomTagInputForm } from '@components/_shared/Form/CustomTagInputForm';
import { FileButtonForm } from '@components/_shared/Form/FileButtonForm';
import { InputForm } from '@components/_shared/Form/InputForm';
import { MultiSelectForm } from '@components/_shared/Form/MultiSelectForm';
import { SwitchForm } from '@components/_shared/Form/SwitchForm';
import { TextareaForm } from '@components/_shared/Form/TextareaForm';
import { REGEXP_DICTIONARY } from '@components/_shared/Form/formRules';
import { Icon } from '@components/_shared/Icon';
import { LinkButton } from '@components/_shared/LinkButton';
import { CustomSpinner } from '@components/_shared/Spinner';
import { CustomTooltip } from '@components/_shared/Tooltip';
import { CustomTypography } from '@components/_shared/Typography';

type Props = {
  articleBg: string | ArrayBuffer | null;
  isLoadingCreateArticle: boolean;
  tematics?: Tematic[];
  editArticleBg: (src: string | ArrayBuffer | null) => void;
  goBack: () => void;
  onChangeIsPublic: (value: boolean) => void;
  onUploadBackground: (value: File) => void;
};

const ACCEPTS = ['.png', '.jpg', '.jpeg'];

export const CreateArticleView: React.FC<Props> = memo(
  ({
    articleBg,
    isLoadingCreateArticle,
    tematics,
    editArticleBg,
    goBack,
    onChangeIsPublic,
    onUploadBackground,
  }) => {
    const { t } = useTranslation();
    const { height } = useResizeHeight();
    const [aiDataLoading, setAiDataLoading] = useState(false);
    const [aiTextLoading, setAiTextLoading] = useState('Получить краткое описание');
    const { reset, watch, getValues, setValue } = useFormContext();
    const [getMetaDoi, { data: doiData, isLoading: isLoadingGetMedaDoi }] =
      useLazyGetMetaDoiQuery();

    const [getDownloadPdfFileDoi, { data: pdfData, isLoading: isLoadingPdfFileDoi }] =
      useLazyDownloadFileQuery();

    const [access, files, doi] = watch(['access', 'files', 'doi']);

    const profile = useProfileInfo();

    const [postTextToAi] = useLazyPostTextToAiQuery();
    const [getTextToAi, { data: generatedTextByAi }] = useLazyGetTextFromAiQuery({
      pollingInterval: aiDataLoading ? 2700 : undefined,
      skipPollingIfUnfocused: aiDataLoading,
    });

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

    const extractTextAndPost = async (file: any) => {
      if (file[0]) {
        setAiDataLoading(true);
        setAiTextLoading('Конвертация pdf-файла...');
        await pdfToText(file[0])
          .then(async (text: string) => {
            setAiTextLoading('Анализируем статью...');
            const formedText = text.replace(/[^a-zA-Z ]/g, '');
            postTextToAi({
              user_id: profile?.user_id,
              message: formedText,
            });
            setTimeout(() => getTextToAi(profile?.user_id), 2000);
          })
          .catch(() => console.error('Failed to extract text from pdf'));
      }
    };

    useEffect(() => {
      if (doiData) {
        reset({ ...getValues(), ...doiData });
      }
    }, [doiData]);

    useEffect(() => {
      if (pdfData) {
        const file = new File([pdfData], JSON.parse(pdfData.name));
        const dt = new DataTransfer();
        dt.items.add(file);
        const file_list = dt.files;
        setValue('files', file_list);
      }
    }, [pdfData]);

    const handleOnChangeIsPublic = (value: boolean) => {
      return () => {
        onChangeIsPublic?.(value);
      };
    };

    const clearPosterImg = () => {
      editArticleBg('');
    };

    useEffect(() => {
      if (generatedTextByAi && generatedTextByAi.result !== 'not ready') {
        setValue('description', generatedTextByAi.result);
        setAiDataLoading(false);
        setAiTextLoading('Получить краткое описание');
      }
    }, [generatedTextByAi?.result]);

    const prepareDoiContent = async () => {
      const formattedUrl = getValues('doi').replace(/(^\w+:|^)\/\//, '');
      await getMetaDoi({ doi: formattedUrl });
      await getDownloadPdfFileDoi(formattedUrl);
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
              editArticleBg(reader.result);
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
              {t('createArticle.title.createArticle')}
            </CustomTypography>
          </div>
          <div className="px-[32px]">
            <div className="flex items-center gap-[15px] px-[18px] py-[13px] rounded-lg border-[3px] border-sub-primary-100">
              <InputForm
                name="doi"
                label={t('createArticle.label.linkDOI')}
              />
              <CustomButton
                color="light-blue"
                variant="filled"
                className="w-[165px] shadow-none h-[42px]"
                onClick={prepareDoiContent}
                disabled={!doi || isLoadingGetMedaDoi}
                isLoading={isLoadingGetMedaDoi}
              >
                Получить
              </CustomButton>
              <CustomTooltip
                className="bg-primary-100"
                placement="bottom-end"
                content={
                  <div className="w-[300px]">
                    <CustomTypography
                      color="white"
                      className="text-xs font-medium"
                    >
                      Введите DOI ссылку на ваше исследование для автоматического заполнения данных
                      о вашем исследовании
                    </CustomTypography>
                  </div>
                }
              >
                <Icon
                  type="info"
                  className="text-sub-primary-250 cursor-pointer"
                />
              </CustomTooltip>
            </div>
          </div>
          <div className="mt-[34px] px-[32px] flex gap-[33px] mb-[59px]">
            <div className="flex flex-col gap-[28px] w-full">
              <TextareaForm
                name="description"
                label={t('createArticle.label.descriptionWork')}
                className="!h-[158px]"
                readOnly={aiDataLoading}
                color="blue"
                rules={{
                  required: true,
                }}
              />
              <div>
                <MultiSelectForm
                  data={optionsKeywords}
                  dataKey="id"
                  name="topics"
                  placeholder={t('createArticle.label.subjects')}
                  containerClassName="!shadow-none !border-blue-gray-200 px-[20px] py-[5px]"
                  textField="label"
                  rules={{
                    required: true,
                  }}
                />
                <div className="mt-[38px] flex gap-[18px] items-center">
                  <SwitchForm
                    name="access"
                    defaultChecked={false}
                  />
                  <div className="flex w-full justify-between">
                    <div className="flex gap-[14px] items-center">
                      <CustomTypography>
                        {t('createArticle.additionalFunctions.limitedAccess.title')}
                      </CustomTypography>
                      <CustomTooltip
                        className="bg-primary-100"
                        placement="bottom-end"
                        content={
                          <div className="w-[300px]">
                            <CustomTypography
                              color="white"
                              className="text-xs font-medium"
                            >
                              {t('createArticle.additionalFunctions.limitedAccess.info')}
                            </CustomTypography>
                          </div>
                        }
                      >
                        <Icon
                          type="info"
                          className="text-sub-primary-250 cursor-pointer"
                        />
                      </CustomTooltip>
                    </div>
                    <div className="flex flex-col gap-[3px]">
                      <CustomButton
                        className="w-[300px]"
                        onClick={() => {
                          if (aiDataLoading) {
                            setAiDataLoading(false);
                            setAiTextLoading('Получить краткое описание');
                          } else extractTextAndPost(getValues('files'));
                        }}
                        disabled={!files}
                      >
                        {aiTextLoading}
                        <CustomTooltip
                          className="bg-primary-100"
                          placement="bottom-end"
                          content={
                            <div className="w-[300px]">
                              <CustomTypography
                                color="white"
                                className="text-xs font-medium"
                              >
                                Функция находится в разработке, результат может вас удивить
                              </CustomTypography>
                            </div>
                          }
                        >
                          {!aiDataLoading ? (
                            <Icon
                              type="experiment"
                              size="sm"
                              className="cursor-pointer"
                            />
                          ) : (
                            <CustomSpinner />
                          )}
                        </CustomTooltip>
                      </CustomButton>
                      <div>
                        <CustomTypography className="text-xs text-gray-500">
                          Требуется PDF-файл
                        </CustomTypography>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-sub-primary-200 w-[212px] max-h-[236px] rounded-lg flex justify-center items-center cursor-pointer border border-dark-primary-100 relative shrink-0">
              {/* TODO: сделать компонент формы */}
              {!articleBg ? (
                <label
                  htmlFor="file"
                  className="w-full h-full cursor-pointer flex justify-center items-center"
                >
                  <input
                    type="file"
                    onChange={handleEditPostBg}
                    className="absolute -z-10 w-0"
                    id="file"
                    accept={ACCEPTS.join(', ')}
                    multiple={false}
                  />
                  <Icon
                    type="camera"
                    className="text-white w-[70px] h-[54px]"
                  />
                </label>
              ) : (
                <div className="relative h-full w-full">
                  <img
                    src={articleBg as string}
                    alt=""
                    className="w-[212px] h-[234px] rounded-lg object-cover"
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
              {t('createArticle.title.aboutWork')}
            </CustomTypography>
          </div>
          <div className="px-[32px] mb-[76px] flex gap-[48px]">
            <TextareaForm
              name="title"
              label={t('createArticle.label.nameWork')}
              className="!h-[160px]"
              color="blue"
              rules={{
                required: true,
                minLength: 10,
              }}
            />
            <TextareaForm
              name="author"
              label={t('createArticle.label.authors')}
              className="!h-[160px]"
              color="blue"
              rules={{
                required: true,
              }}
            />
          </div>
          <div className="px-[32px] flex items-center gap-[42px]">
            <div className="w-2/4">
              <InputForm
                name="container_title"
                label={t('createArticle.label.magazines')}
                rules={{
                  required: true,
                }}
              />
            </div>

            <div className="flex items-center w-2/4 justify-between gap-[10px]">
              <div className="w-[147px]">
                <InputForm
                  name="date_parts"
                  label={t('createArticle.label.year')}
                  rules={{
                    required: true,
                  }}
                />
              </div>
              <div className="w-[147px]">
                <InputForm
                  name="volume"
                  label={t('createArticle.label.tome')}
                  rules={{
                    required: true,
                  }}
                />
              </div>
              <div className="w-[147px]">
                <InputForm
                  name="page"
                  label={t('createArticle.label.pages')}
                  rules={{
                    pattern: {
                      value: REGEXP_DICTIONARY.page,
                      message: 'Разрешено только числовые значения, запятая, дефис',
                    },
                    required: true,
                  }}
                />
              </div>
            </div>
          </div>
          <div className="px-[32px] mt-[28px] mb-[41px]">
            <CustomTagInputForm
              name="keywords"
              className="w-[380px]"
              placeholder="Для добавления слова нажмите Пробел"
              rules={{
                required: true,
              }}
            />
          </div>
          {/* TODO: Добавить анимацию на открытие блока */}
          {!access && (
            <>
              <div className="px-[40px] py-[15px] bg-gradient-to-r from-sub-primary-100 mb-[29px] uppercase">
                <CustomTypography
                  variant="h4"
                  className="leading-none"
                >
                  {t('createArticle.title.fullTextArticle')}
                </CustomTypography>
              </div>
              <div className="px-[32px]">
                {/* <TextareaForm
                  name="fullText"
                  label="Текст статьи"
                  color="blue"
                  className="!h-[267px]"
                  rules={{
                    required: true,
                  }}
                /> */}
                <div className="mt-[30px]">
                  <CustomTypography className="font-medium mb-[11px]">
                    {t('createArticle.additionalFunctions.fullArticleFile')}
                  </CustomTypography>
                  <div>
                    <FileButtonForm
                      name="files"
                      rules={{
                        required: true,
                      }}
                      className="flex items-center justify-center w-[190px] h-[44px] transition-all rounded-lg border border-dark-primary-100 gap-[7.5px] hover:bg-sub-primary-100 focus:ring focus:ring-white/50 active:opacity-[0.85]"
                      text={
                        isLoadingPdfFileDoi ? 'Ищем файл...' : t('createArticle.button.uploadFile')
                      }
                      iconRight="add"
                      classNameIcon="w-[14px] h-[14px] text-dark-primary-100"
                      maxFiles={1}
                      accept="application/pdf"
                      disabled={isLoadingPdfFileDoi}
                      isDownload
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          <div className="px-[32px]">
            <div className="flex items-center gap-[24px] justify-between">
              <div className="flex items-center gap-[24px]">
                <CustomButton
                  color="light-blue"
                  variant="filled"
                  className="w-[165px] h-[42px]"
                  type="submit"
                  isLoading={isLoadingCreateArticle}
                  disabled={isLoadingCreateArticle}
                  onClick={handleOnChangeIsPublic(true)}
                >
                  {t('common.publish')}
                </CustomButton>
                <CustomButton
                  className="w-[165px]"
                  onClick={goBack}
                >
                  {t('common.cancel')}
                </CustomButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

CreateArticleView.displayName = 'CreateArticleView';
