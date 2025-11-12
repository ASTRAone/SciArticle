import React from 'react';
import Modal from 'react-modal';

import { Icon } from '../Icon';
import { CustomTypography } from '../Typography';

type Props = {
  open: boolean;
  closeModal: () => void;
  classNameContainer?: string;
  children: React.ReactNode;
  isClose?: boolean;
  title?: string;
  subTitle?: string;
  classNameTitle?: string;
  classNameChildren?: string;
};

const customStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    transform: 'translate(-50%, -50%)',
    padding: 0,
  },
  overlay: {
    backgroundColor: 'rgba(53, 53, 53, 0.60)',
    zIndex: 10,
  },
};

export const CustomModal: React.FC<Props> = ({
  open,
  closeModal,
  children,
  classNameContainer,
  // subTitle,
  isClose = true,
  title,
  classNameTitle,
  classNameChildren,
}) => {
  return (
    <Modal
      isOpen={open}
      onRequestClose={closeModal}
      style={customStyles}
    >
      <div className={`relative min-w-[420px] ${classNameContainer}`}>
        <div className={`${classNameChildren} ${isClose || title ? 'mt-[20px]' : ''}`}>
          {children}
        </div>
        {title && (
          <div className="flex mb-[10px]">
            <CustomTypography className={`${classNameTitle} absolute top-2.5 text-lg pb-[30px]`}>
              {title}
            </CustomTypography>
            {/* {subTitle && (
              <CustomTypography className={`${classNameTitle} absolute text-xs top-2.5 mt-[20px]`}>
                {subTitle}
              </CustomTypography>
            )} */}
            {isClose && (
              <Icon
                type="close"
                className="cursor-pointer absolute top-2.5 right-3 w-4 dark-primary-100 "
                onClick={closeModal}
              />
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};

Modal.setAppElement('#root');
