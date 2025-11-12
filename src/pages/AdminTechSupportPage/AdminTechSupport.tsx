import React, { useState } from 'react';

import { Column } from '@utils/table';
import { ADMIN_MENU_OPTIONS_SUPPORTS, BUTTONS_FILTERS_TECHSUPPORT_ADMIN } from '@utils/constants';
import { Typography } from '@material-tailwind/react';

import { PageableTable } from '@components/PageableTable';
import { CustomMenu } from '@components/_shared/Menu';
import { Icon } from '@components/_shared/Icon';
import { FiltersBtn } from '@components/_shared/FiltersBtn';
import { CustomTypography } from '@components/_shared/Typography';

export type SupportTableModel = {
  defendant: string;
  author: string;
  date: string;
  complaint: string;
};

const data: SupportTableModel[] = [
  {
    defendant: 'John Michael',
    date: '23/04/18',
    author: 'Manager',
    complaint: 'Absurd',
  },
  {
    defendant: 'Alexa Liras',
    author: 'Developer',
    date: '23/04/18',
    complaint: 'Absurd',
  },
  {
    defendant: 'Laurent Perrier',
    author: 'Executive',
    date: '19/09/17',
    complaint: 'Absurd',
  },
  {
    defendant: 'Michael Levi',
    author: 'Developer',
    date: '24/12/08',
    complaint: 'Absurd',
  },
  {
    defendant: 'Richard Gran',
    author: 'Manager',
    date: '04/10/21',
    complaint: 'Absurd',
  },
  {
    defendant: 'Laurent Perrier',
    author: 'Executive',
    date: '19/09/17',
    complaint: 'Absurd',
  },
  {
    defendant: 'Michael Levi',
    author: 'Developer',
    date: '24/12/08',
    complaint: 'Absurd',
  },
  {
    defendant: 'Richard Gran',
    author: 'Manager',
    date: '04/10/21',
    complaint: 'Absurd',
  },
];

const columns: Column<SupportTableModel>[] = [
  {
    key: 'date',
    getTitleContent: () => 'Ответчик',
    getRowContent: (field, row) => (
      <CustomTypography className="flex justify-center">{field}</CustomTypography>
    ),
  },
  {
    key: 'author',
    getTitleContent: () => 'Автор',
    getRowContent: (field, row) => (
      <CustomTypography className="flex justify-center">{field}</CustomTypography>
    ),
  },
  {
    key: 'defendant',
    getTitleContent: () => 'Дата жалобы',
    getRowContent: (field, row) => (
      <CustomTypography className="flex justify-center">{field}</CustomTypography>
    ),
  },
  {
    key: 'complaint',
    getTitleContent: () => 'Предмет жалобы',
    getRowContent: (field, row) => (
      <CustomTypography className="flex justify-center">{field}</CustomTypography>
    ),
  },
  {
    key: null,
    getTitleContent: () => 'Действия',
    getRowContent: (field, row) => (
      <CustomTypography className="flex justify-center">
        <CustomMenu
          data={ADMIN_MENU_OPTIONS_SUPPORTS}
          trigger={<Icon type="ellipsis" />}
          menuProps={{ placement: 'bottom-end' }}
        />
      </CustomTypography>
    ),
  },
];

const AdminTechSupport: React.FC = () => {
  const [activeFilterBtn, setActiveFilterBtn] = useState<string | number>(
    BUTTONS_FILTERS_TECHSUPPORT_ADMIN[0].value,
  );
  return (
    <div className="h-full w-full flex gap-[8px] flex-col">
      <FiltersBtn
        data={BUTTONS_FILTERS_TECHSUPPORT_ADMIN}
        onChange={setActiveFilterBtn}
        activeFilter={activeFilterBtn}
        view="admin"
      />
      <PageableTable
        columns={columns}
        data={data}
      />
    </div>
  );
};

export default AdminTechSupport;
