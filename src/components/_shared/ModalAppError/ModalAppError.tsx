import React from 'react';

import { CustomModal } from '../CustomModal';
import { GeneralAppErrorMessage } from '../GeneralAppErrorMessage';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  comment?: string;
};

const DEFAULT_COMMENT = 'Пожалуйста, повторите запрос позднее';

export const ModalAppError: React.FC<Props> = ({ isOpen, comment = DEFAULT_COMMENT, onClose }) => {
  return (
    <CustomModal
      open={isOpen}
      closeModal={onClose}
      classNameContainer="min-w-[600px] p-[20px]"
    >
      <GeneralAppErrorMessage
        title="Произошла ошибка"
        comment={comment}
        buttonText="Закрыть"
        onButtonClick={onClose}
      />
    </CustomModal>
  );
};
