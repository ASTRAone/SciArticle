import React, { useCallback, useState } from 'react';

import { CustomModal } from '@components/_shared/CustomModal';
import { TabList } from '@components/_shared/TabList';
import { CustomTabsHeader } from '@components/_shared/TabList/components/CustomTabsHeader';
import { CustomTab } from '@components/_shared/TabList/components/CustomTab';
import { CustomTabsBody } from '@components/_shared/TabList/components/CustomTabsBody';
import { CustomTabPanel } from '@components/_shared/TabList/components/CustomTabPanel';

import { TabFeed } from './components/Feed';
import { TabContacts } from './components/Contacts';
import { TabMailing } from './components/Mailing';
import { TabNotification } from './components/Notification';
import { TabBlackList } from './components/BlackList';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type TabValues = 'feed' | 'contacts' | 'mailing' | 'notification' | 'blackList';

type Tab = {
  label: string;
  value: TabValues;
};

const TABS: Tab[] = [
  {
    label: 'Лента',
    value: 'feed',
  },
  {
    label: 'Контакты',
    value: 'contacts',
  },
  {
    label: 'Рассылка',
    value: 'mailing',
  },
  {
    label: 'Уведомления',
    value: 'notification',
  },
  {
    label: 'Черный список',
    value: 'blackList',
  },
];

export const ModalSystemSettings: React.FC<Props> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState(TABS[0].value);

  const onChangeActiveTab = useCallback((value: TabValues) => {
    return () => {
      setActiveTab(value);
    };
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'feed':
        return <TabFeed onClose={onClose} />;

      case 'contacts':
        return <TabContacts onClose={onClose} />;

      case 'mailing':
        return <TabMailing onClose={onClose} />;

      case 'notification':
        return <TabNotification onClose={onClose} />;

      case 'blackList':
        return <TabBlackList onClose={onClose} />;

      default:
        return null;
    }
  };

  return (
    <CustomModal
      open={isOpen}
      closeModal={onClose}
      classNameContainer="w-[620px] p-[0] min-h-[505px]"
      classNameChildren="h-full flex flex-col"
      isClose={false}
    >
      <div className="h-[505px]">
        <div className="">
          <TabList
            value={activeTab}
            orientation="vertical"
          >
            <CustomTabsHeader className="bg-light-gray-50 w-[209px] h-[505px] pt-[60px] pl-[13px] pr-[14px]  border-r border-light-gray-100 rounded-none">
              {TABS.map(({ value, label }) => (
                <CustomTab
                  key={value}
                  value={value}
                  onClick={onChangeActiveTab(value)}
                  className="h-[50px]"
                >
                  {label}
                </CustomTab>
              ))}
            </CustomTabsHeader>
            <CustomTabsBody className="p-0">
              {TABS.map(({ value }) => (
                <CustomTabPanel
                  key={value}
                  value={value}
                  className="p-0"
                >
                  {renderContent()}
                </CustomTabPanel>
              ))}
            </CustomTabsBody>
          </TabList>
        </div>
      </div>
    </CustomModal>
  );
};
