import React, { ChangeEvent } from 'react';

import { FileBox } from '@components/CreateArticle/components/FileBox';

import { Icon } from '../Icon';
import { IconTypes } from '../Icon/IconsDictionary';
import { CustomTypography } from '../Typography';

type Props = Omit<
  React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>,
  'type'
> & {
  className?: string;
  text?: string;
  iconRight?: IconTypes;
  iconLeft?: IconTypes;
  classNameIcon?: string;
  error?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChangeForm?: (...event: any[]) => void;
  maxFiles?: number;
  value?: FileList;
  isDownload?: boolean;
};

export const FileButton: React.FC<Props> = ({
  className,
  text = 'Выберите файл',
  iconRight,
  iconLeft,
  classNameIcon,
  error,
  onChangeForm,
  maxFiles,
  value,
  isDownload,
  ...rest
}) => {
  const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;

    if (files) {
      onChangeForm?.(files);
    }
  };

  const deleteFile = (fileName: string) => {
    return () => {
      if (!value) return;

      const newFiles = Array.from(value).filter((file) => file.name !== fileName);
      onChangeForm?.(newFiles);
    };
  };

  return (
    <div>
      <label className="input-file relative w-fit block">
        <input
          {...rest}
          type="file"
          className="absolute opacity-0 -z-10 w-full"
          onChange={handleOnChange}
          maxLength={maxFiles}
        />
        <span className={`relative cursor-pointer outline-0 no-underline ${className}`}>
          {iconLeft && (
            <Icon
              type={iconLeft}
              className={classNameIcon}
            />
          )}
          {text}
          {iconRight && (
            <Icon
              type={iconRight}
              className={classNameIcon}
            />
          )}
        </span>
        {error && (
          <CustomTypography
            variant="small"
            color={error ? 'red' : 'gray'}
            className="mt-2 flex items-center gap-1 font-normal text-xs"
          >
            <>Обязательное поле</>
          </CustomTypography>
        )}
      </label>

      <div className="flex flex-col gap-[10px] my-[20px]">
        {value &&
          Array.from(value).map((file) => (
            <FileBox
              data={file}
              key={file.name}
              isDownloaded={isDownload}
              onDeleteItem={deleteFile(file.name)}
            />
          ))}
      </div>
    </div>
  );
};

export type { Props as PropsFileButton };
