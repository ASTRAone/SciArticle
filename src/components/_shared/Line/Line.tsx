import React from 'react';

type Props = {
  className?: string;
};

export const Line: React.FC<Props> = ({ className }) => {
  return <hr className={className} />;
};
