import React, { PropsWithChildren } from 'react';

import { GeneralAppErrorMessage } from '@components/_shared/GeneralAppErrorMessage';

type State = {
  hasError: boolean;
};

type Props = PropsWithChildren<{
  t: (key: string) => string;
}>;

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  onReload = () => window.location.reload();

  render() {
    const { children } = this.props;

    if (this.state.hasError) {
      return (
        <GeneralAppErrorMessage
          title="Упс... Произошла ошибка при работе с приложением"
          comment="Попробуйте перезагрузить страницу"
          buttonText="Перезагрузить"
          onButtonClick={this.onReload}
        />
      );
    }

    return <>{children}</>;
  }
}

export { ErrorBoundary };
