import { ReactNode } from 'react';

type BaseColumn = {
  align?: 'left' | 'right' | 'center';
  width?: number | string;
  minWidth?: number;
  hide?: boolean;
};

type DataColumn<R> = BaseColumn &
  {
    [K in keyof R]: {
      key: K;
      getTitleContent: () => ReactNode | string;
      getRowContent: (field: R[K], row: R, isRowHover?: boolean) => ReactNode;
    };
  }[keyof R];

type EmptyColumn<R> = BaseColumn & {
  key: null;
  getTitleContent?: () => ReactNode | string;
  getRowContent: (field: null, row: R, isRowHover?: boolean) => ReactNode;
};

export type Column<R> = DataColumn<R> | EmptyColumn<R>;
