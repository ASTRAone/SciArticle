import React from 'react';

import { Textarea, TextareaProps } from '@material-tailwind/react';

type Props = TextareaProps & React.RefAttributes<HTMLDivElement>;

export const CustomTextArea: React.FC<Props> = ({ ...rest }) => {
  return <Textarea {...rest} />;
};

export type { Props as TextareaProps };
