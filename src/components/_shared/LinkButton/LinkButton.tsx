import React from 'react';
import { Link, LinkProps } from 'react-router-dom';

type Props = LinkProps & React.RefAttributes<HTMLAnchorElement>;

export const LinkButton: React.FC<Props> = ({ children, ...rest }) => {
  return <Link {...rest}>{children}</Link>;
};

export type { Props as LinkButtonProps };
