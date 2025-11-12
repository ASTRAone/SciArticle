import React from 'react';
import { useTranslation } from 'react-i18next';

import { ErrorBoundary } from '@components/ErrorBoundary';

type Props = {
  children: React.ReactNode;
};

const ErrorBoundaryProvider: React.FC<Props> = ({ children }) => {
  const { t } = useTranslation();

  return <ErrorBoundary t={t}>{children}</ErrorBoundary>;
};

export { ErrorBoundaryProvider };
