import React from 'react';

import { CustomModal } from '@components/_shared/CustomModal';
import { CustomTypography } from '@components/_shared/Typography';
import { VerificationBlock } from '@components/_shared/VerificationBlock';
import { Line } from '@components/_shared/Line';
import { Subjects } from '@components/Profile/components/Subjects';
import { CustomTextArea } from '@components/_shared/Textarea';
import { LinkButton } from '@components/_shared/LinkButton';
import { Icon } from '@components/_shared/Icon';

type Data = {
  text: string;
};

type Props = {
  isOpen: boolean;
  closeModal: () => void;
  data: Data[];
  text: string;
};

export const ModalSciences: React.FC<Props> = ({ isOpen, closeModal, data, text }) => {
  return (
    <CustomModal
      open={isOpen}
      closeModal={closeModal}
    >
      <div className="px-[27px] pt-[37px] pb-[18px] w-[511px]">
        <div className="flex items-center gap-[22px] mb-[19px]">
          <CustomTypography
            className="uppercase"
            variant="h4"
          >
            ivan lipenkin punisher
          </CustomTypography>
          <div className="flex items-center gap-[5px]">
            <VerificationBlock
              meta="id"
              className="bg-green-100"
            />
            <VerificationBlock
              meta="sa"
              className="bg-dark-primary-100 text-[10px] font-semibold pr-[1px]"
            />
          </div>
        </div>
        <Line />
        <div className="mt-[17px] flex flex-wrap gap-[12px] mb-[17px]">
          {data.map(({ text }, index) => (
            <Subjects
              text={text}
              key={index}
            />
          ))}
        </div>
        <Line />
        <div className="mt-[10px] mb-[21px]">
          <CustomTextArea
            readOnly
            className="min-h-[122px]"
            label="Статус пользователя"
            value={text}
          />
        </div>
        <Line />
        <div className="mt-[18px] flex items-center gap-[20px]">
          <LinkButton to="">
            <Icon
              type="vk"
              size="xxxl"
              className="text-light-blue-600"
            />
          </LinkButton>
          <LinkButton to="">
            <Icon
              type="telegram"
              size="xxxl"
              className="text-light-blue-500"
            />
          </LinkButton>
        </div>
      </div>
    </CustomModal>
  );
};
