import React, { ReactNode } from 'react';

import { ThemeProvider } from '@material-tailwind/react';
import { BadgeStyleProps, badgeTheme } from '@utils/badgeTheme';
import { ButtonStyleProps, buttonTheme } from '@utils/buttonTheme';
import { CardFooterStyleProps, cardFooterTheme } from '@utils/cardFooterTheme';
import { CardHeaderStyleProps, cardHeaderTheme } from '@utils/cardHeaderTheme';
import { CardStyleProps, cardTheme } from '@utils/cardTheme';
import { CarouselStyleProps, carouselTheme } from '@utils/caruselTheme';
import { CheckboxStylesType, checkboxTheme } from '@utils/checkboxTheme';
import { ChipStyleProps, chipTheme } from '@utils/chipTheme';
import { DialogStyleProps, dialogTheme } from '@utils/dialogTheme';
import { InputStyleProps, inputTheme } from '@utils/inputTheme';
import { MenuStyleProps, menuTheme } from '@utils/menuTheme';
import { NavBarStyleProps, navBarTheme } from '@utils/navBarTheme';
import { PanelListStyleProps, panelListTheme } from '@utils/panelListTheme';
import { ParagraphStyleProps, paragraphTheme } from '@utils/paragraphTheme';
import { PopupStyleProps, popupTheme } from '@utils/popupTheme';
import { SelectStyleProps, selectTheme } from '@utils/selectTheme';
import { SwitchStylesProps, swithTheme } from '@utils/switchTheme';
import { TabPanelStyleProps, tabPanelTheme } from '@utils/tabPanelTheme';
import { TabStyleProps, tabTheme } from '@utils/tabTheme';
import { TabsBodyStyleProps, tabsBodyTheme } from '@utils/tabsBodyTheme';
import { TabsHeaderStylesType, tabsHeaderTheme } from '@utils/tabsHeaderTheme';
import { TooltipStyleProps, tooltipTheme } from '@utils/tooltipTheme';

type Theme = ButtonStyleProps &
  InputStyleProps &
  PopupStyleProps &
  SelectStyleProps &
  CardStyleProps &
  CardHeaderStyleProps &
  CardFooterStyleProps &
  ParagraphStyleProps &
  NavBarStyleProps &
  BadgeStyleProps &
  PanelListStyleProps &
  MenuStyleProps &
  TooltipStyleProps &
  DialogStyleProps &
  CarouselStyleProps &
  SwitchStylesProps &
  TabsBodyStyleProps &
  TabStyleProps &
  TabsHeaderStylesType &
  TabPanelStyleProps &
  CheckboxStylesType &
  ChipStyleProps;

const theme: Theme = {
  ...buttonTheme,
  ...inputTheme,
  ...popupTheme,
  ...selectTheme,
  ...cardTheme,
  ...cardHeaderTheme,
  ...cardFooterTheme,
  ...paragraphTheme,
  ...navBarTheme,
  ...badgeTheme,
  ...panelListTheme,
  ...menuTheme,
  ...tooltipTheme,
  ...dialogTheme,
  ...carouselTheme,
  ...swithTheme,
  ...tabsBodyTheme,
  ...tabTheme,
  ...tabsHeaderTheme,
  ...tabPanelTheme,
  ...checkboxTheme,
  ...chipTheme,
};

type Props = {
  children: ReactNode;
};

export const CustomThemeProvider: React.FC<Props> = ({ children }) => {
  return <ThemeProvider value={theme}>{children}</ThemeProvider>;
};
