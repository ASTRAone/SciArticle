import React from 'react';

import { AuthorItem } from '@src/redux/article/article';

import { MiniAuthorProfileItem } from './components/MiniProfileAuthorItem';

type Props = {
  author: AuthorItem | undefined;
  isMe: boolean;
  file?: string;
  onNavigateToUser?: () => void;
  onNavigateToLogin?: (value: string) => void;
};

export const MiniAuthorProfile: React.FC<Props> = ({
  author,
  isMe,
  file,
  onNavigateToUser,
  onNavigateToLogin,
}) => {
  return (
    <div className="flex flex-col gap-[4px] rounded-2xl w-[240px] pt-[15px] pb-[9px] px-[12px] bg-white">
      <MiniAuthorProfileItem
        file={file}
        isMe={isMe}
        author={author}
        onNavigateToUser={() => onNavigateToUser?.()}
        onNavigate={(value) => onNavigateToLogin?.(value)}
      />
    </div>
  );
};
