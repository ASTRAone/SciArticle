import React from 'react';

import { TabPanel, TabPanelProps } from '@material-tailwind/react';

type Props = TabPanelProps & React.RefAttributes<HTMLDivElement>;

export const CustomTabPanel: React.FC<Props> = ({ ...rest }) => {
  return <TabPanel {...rest} />;
};

export type { Props as PropsCustomTabPanel };
