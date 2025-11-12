import React from 'react';

type Props = {
  className?: string;
  meta?: string;
};

export const VerificationBlock: React.FC<Props> = ({ className, meta }) => {
  return (
    <div
      className={`uppercase text-white w-[23px] h-[23px] flex items-center justify-center rounded-full ${className}`}
    >
      {meta}
    </div>
  );
};
