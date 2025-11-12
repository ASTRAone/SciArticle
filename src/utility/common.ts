import { TypeListArticle } from './constants';

export type IconObject = {
  icon: JSX.Element;
  align: 'left' | 'right';
};

export type IconSizes = 'xxs' | 'xs' | 'sm' | 'md' | 'xl' | 'xxl' | 'xxxl';

export type View = 'admin' | 'support' | 'user';

export type ButtonSizes = 'sm' | 'md' | 'lg';
export type ButtonVariant = 'filled' | 'outlined' | 'gradient' | 'text';

export type ButtonFilter = {
  id: number;
  label: string;
  value: TypeListArticle;
  isActive?: boolean;
};

// export type ITems

export type UUID = string;

export type ErrorResponse = {
  error: {
    status: number;
    data: {
      error: string;
    };
  };
};

export const uniqueID = <T extends { id: string }>(arr: T[]): string | undefined => {
  const uniqueId = Math.random().toString(36);
  const isDoubleId = arr.find((elem) => elem.id.includes(uniqueId));
  if (isDoubleId?.id) {
    uniqueID(arr);
  } else {
    return Math.random().toString(36);
  }
};
