import { useEffect, useState } from 'react';

type ReturnValues = {
  height: number;
};

export const useResizeHeight = (): ReturnValues => {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const updateSize = () => {
      setHeight(document.documentElement.scrollHeight);
    };

    window.addEventListener('resize', updateSize);
    updateSize();

    return () => window.removeEventListener('resize', updateSize);
  }, [height]);

  return { height };
};
