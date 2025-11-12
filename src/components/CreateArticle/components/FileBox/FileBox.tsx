import React from 'react';

import { Icon } from '@components/_shared/Icon';
import { CustomTooltip } from '@components/_shared/Tooltip';
import { CustomTypography } from '@components/_shared/Typography';

type Props = {
  data: File;
  isDownloaded?: boolean;
  onDeleteItem?: () => void;
};

export const FileBox: React.FC<Props> = ({ data, isDownloaded, onDeleteItem }) => {
  // TODO: переделать
  const downloadFile = async () => {
    if (data) {
      const url = window.URL.createObjectURL(data);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', data.name);
      document.body.appendChild(link);
      link.click();
    }
  };

  return (
    <div>
      <div className="flex items-center">
        {data.name.length > 90 ? (
          <CustomTooltip
            placement="top-start"
            content={data.name}
          >
            <div className="truncate">{data.name}</div>
          </CustomTooltip>
        ) : (
          <CustomTypography className="truncate">{data.name}</CustomTypography>
        )}

        {onDeleteItem && (
          <Icon
            type="close"
            onClick={onDeleteItem}
            className="cursor-pointer text-dark-primary-100 ml-[10px]"
          />
        )}
        {isDownloaded && (
          <Icon
            type="download"
            onClick={downloadFile}
            className="cursor-pointer text-dark-primary-100 ml-[10px]"
          />
        )}
      </div>
    </div>
  );
};
