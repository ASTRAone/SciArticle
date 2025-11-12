import React from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';

type Props = {
  helmetName?: string;
  helmetDescription?: string;
};

export const HelmetComponent: React.FC<Props> = ({ helmetDescription = '', helmetName = '' }) => {
  const currentLocation = window.location.href;

  return (
    <HelmetProvider>
      <div>
        <Helmet>
          <title>{helmetName}</title>
          <meta
            name="description"
            content={helmetDescription?.substring(0, 156).trim() + '...'}
          />
          <meta
            property="og:url"
            content={currentLocation}
          />
          <meta
            property="og:title"
            content={helmetName}
          />
          <meta
            property="og:description"
            content={helmetDescription?.substring(0, 156).trim() + '...'}
          />
          <meta
            property="twitter:url"
            content="https://sciarticle.ru/"
          />
          <meta
            name="twitter:title"
            content={helmetName}
          />
          <meta
            name="twitter:description"
            content={helmetDescription?.substring(0, 156).trim() + '...'}
          />
        </Helmet>
      </div>
    </HelmetProvider>
  );
};
