import React, { ComponentPropsWithRef, ForwardedRef, forwardRef, PropsWithChildren } from 'react';

import { IconSizes } from '@utils/common';

import { dictionary, IconTypes } from './IconsDictionary';

type IconProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
  type: IconTypes;
  size?: IconSizes;
};

type Props = Omit<ComponentPropsWithRef<'div'>, keyof IconProps> &
  IconProps &
  PropsWithChildren & {
    ref?: ForwardedRef<HTMLFormElement>;
  };

const iconsSizes: Record<IconSizes, string> = {
  xxs: 'w-2.5',
  xs: 'w-3.5',
  sm: 'w-4',
  md: 'w-5',
  xl: 'w-6',
  xxl: 'w-7',
  xxxl: 'w-8',
};

const IconInner = (props: Props, ref?: ForwardedRef<HTMLDivElement>) => {
  const { type, size = 'xl', className, ...rest } = props;
  const Icon = dictionary[type];
  const classNameByIconsSizes = iconsSizes[size];
  const classNames = `${className} ${classNameByIconsSizes}`;

  if (!Icon) return null;

  return (
    <div
      {...rest}
      ref={ref}
      className={classNames}
    >
      <Icon />
    </div>
  );
};

const Icon = forwardRef(IconInner) as (
  props: Props & { ref?: ForwardedRef<HTMLDivElement> },
) => ReturnType<typeof IconInner>;

export { Icon };
