import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { DATA_DIALOG } from '@utils/constants';

import { ScreenRoute } from '@src/types/Screen.routes.enum';

import { CustomModal } from '@components/_shared/CustomModal';
import { CustomButton } from '@components/_shared/Button';
import { CustomTypography } from '@components/_shared/Typography';
import { Icon } from '@components/_shared/Icon';

type Props = {
  open: boolean;
  closeModal: () => void;
};

export type VariantPublication = 'article' | 'post';

export const ModalCreatePublication: React.FC<Props> = ({ open, closeModal }) => {
  const navigate = useNavigate();

  const variantTextHelp: Record<VariantPublication, string> = useMemo(
    () => ({
      article:
        'Статья – публикация основанная на вашем исследовании. В ней необходимо указать данные первоисточника и прикрепить файл исследования',
      post: 'Пост – публикация в формате свободного повествования. В нем могут быть описаны: личный исследовательский опыт, текущие результаты деятельности, наблюдения, взгляды и.т.д.',
    }),
    [[]],
  );

  const [activePublication, setActivePublication] = useState<'article' | 'post'>();
  const { t } = useTranslation();

  const changeActivePublication = (value: 'article' | 'post') => {
    return () => {
      setActivePublication(value);
    };
  };

  const onClick = useCallback(() => {
    switch (activePublication) {
      case 'article':
        navigate(`/${ScreenRoute.CREATE_ARTICLE}`);
        break;
      case 'post':
        navigate(`/${ScreenRoute.CREATE_POST}`);
        break;

      default:
        break;
    }
  }, [activePublication]);

  return (
    <CustomModal
      open={open}
      closeModal={closeModal}
      classNameContainer="px-[70px] max-w-[480px] py-[15px]"
    >
      <div className="flex flex-col items-center">
        <CustomTypography className="text-sub-primary-50 text-lg mb-[8px]">
          {t('articleFeed.modalCreatePublication.text.title')}
        </CustomTypography>
        <CustomTypography className="text-xs text-sub-primary-50/60 mb-[8px]">
          {t('articleFeed.modalCreatePublication.text.subtitle')}
        </CustomTypography>
        <div className="flex items-center gap-[24px]">
          {DATA_DIALOG.map(({ label, value, iconType }) => {
            const active = value === activePublication;
            const variant = active ? 'filled' : 'outlined';
            const color = active ? 'light-blue' : 'white';
            return (
              <CustomButton
                key={value}
                variant={variant}
                color={color}
                className="border w-[130px] p-[5px]"
                onClick={changeActivePublication(value)}
                actions={[
                  {
                    icon: (
                      <Icon
                        type={iconType}
                        size="xxxl"
                        className="shrink-0"
                      />
                    ),
                    align: 'left',
                  },
                ]}
              >
                {t(label)}
              </CustomButton>
            );
          })}
        </div>
        {activePublication && (
          <CustomTypography className="mt-[10px] !text-xxs text-center font-medium leading-tight text-dark-primary-50">
            {t(variantTextHelp[activePublication])}
          </CustomTypography>
        )}

        <div className="flex items-center gap-[24px] mt-[20px]">
          <CustomButton
            variant="filled"
            color="gray"
            className="w-[130px] p-[10px]"
            size="lg"
            onClick={onClick}
            disabled={!activePublication}
          >
            {t('common.create')}
          </CustomButton>
          <CustomButton
            className="w-[130px] p-[9px]"
            size="lg"
            onClick={closeModal}
          >
            {t('common.cancel')}
          </CustomButton>
        </div>
      </div>
    </CustomModal>
  );
};
