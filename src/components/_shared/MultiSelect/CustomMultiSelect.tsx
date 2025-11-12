import React from 'react';
import Multiselect, { MultiselectProps } from 'react-widgets/cjs/Multiselect';
import 'react-widgets/styles.css';

type Props = MultiselectProps & {
  error?: boolean;
};

export const CustomMultiSelect: React.FC<Props> = ({ error, containerClassName, ...rest }) => {
  return (
    <Multiselect
      {...rest}
      containerClassName={`${containerClassName} ${error ? '!border-red-500' : ''}`}
    />
  );
};

export type { Props as MultiselectProps };
