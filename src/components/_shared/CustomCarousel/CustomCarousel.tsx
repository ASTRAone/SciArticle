import React from 'react';

import { Carousel, CarouselProps } from '@material-tailwind/react';

type Props = CarouselProps & React.RefAttributes<HTMLDivElement>;

export const CustomCarousel: React.FC<Props> = ({ children, ...rest }) => {
  return <Carousel {...rest}>{children}</Carousel>;
};
