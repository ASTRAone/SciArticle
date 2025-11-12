import React from 'react';
import { useCookies } from 'react-cookie';

import { CustomButton } from '../Button';
import { CustomTypography } from '../Typography';

export const CookieConsent: React.FC = () => {
  const [, setCookie] = useCookies(['cookieConsent']);
  const giveCookieConsent = () => {
    setCookie('cookieConsent', true, { path: '/' });
  };
  return (
    <div className="flex w-full items-center justify-center fixed z-10 bottom-[40px]">
      <div className="flex gap-[22px] items-center justify-center bg-white border-2 rounded-2xl box-border min-w-[800px] p-[20px] margin-[10px]">
        <CustomTypography
          className="text-black"
          color="white"
        >
          Мы используем cookie-файлы для наилучшего представления платформы. Продолжая пользоваться
          сайтом, вы даёте согласие на работу с этими файлами
        </CustomTypography>
        <CustomButton
          className=""
          color="blue"
          variant="outlined"
          onClick={giveCookieConsent}
        >
          Согласен
        </CustomButton>
      </div>
    </div>
  );
};
