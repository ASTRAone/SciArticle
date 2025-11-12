import React from 'react';

import { Column } from '@utils/table';

import { PageableTable } from '@components/PageableTable';
import { CustomTypography } from '@components/_shared/Typography';
export type UsersTableModel = {
  name: string;
  date: string;
  publications: string;
  comments: string;
  subscribers: string;
  subscribes: string;
};

const data: UsersTableModel[] = [
  {
    name: 'John Michael',
    date: '23/04/18',
    publications: '10(4/6)',
    comments: '99',
    subscribers: '11',
    subscribes: '5',
  },
  {
    name: 'John Michael',
    date: '23/04/18',
    publications: '10(4/6)',
    comments: '99',
    subscribers: '11',
    subscribes: '5',
  },
  {
    name: 'John Michael',
    date: '23/04/18',
    publications: '10(4/6)',
    comments: '99',
    subscribers: '11',
    subscribes: '5',
  },
  {
    name: 'John Michael',
    date: '23/04/18',
    publications: '10(4/6)',
    comments: '99',
    subscribers: '11',
    subscribes: '5',
  },
  {
    name: 'John Michael',
    date: '23/04/18',
    publications: '10(4/6)',
    comments: '99',
    subscribers: '11',
    subscribes: '5',
  },
  {
    name: 'John Michael',
    date: '23/04/18',
    publications: '10(4/6)',
    comments: '99',
    subscribers: '11',
    subscribes: '5',
  },
  {
    name: 'John Michael',
    date: '23/04/18',
    publications: '10(4/6)',
    comments: '99',
    subscribers: '11',
    subscribes: '5',
  },
  {
    name: 'John Michael',
    date: '23/04/18',
    publications: '10(4/6)',
    comments: '99',
    subscribers: '11',
    subscribes: '5',
  },
];

const columns: Column<UsersTableModel>[] = [
  {
    key: 'name',
    getTitleContent: () => 'Имя пользователя',
    getRowContent: (field, row) => (
      <CustomTypography className="flex justify-center">{field}</CustomTypography>
    ),
  },
  {
    key: 'date',
    getTitleContent: () => 'Дата регистрации',
    getRowContent: (field, row) => (
      <CustomTypography className="flex justify-center">{field}</CustomTypography>
    ),
  },
  {
    key: 'publications',
    getTitleContent: () => 'Публикации (С/П)',
    getRowContent: (field, row) => (
      <CustomTypography className="flex justify-center">{field}</CustomTypography>
    ),
  },
  {
    key: 'comments',
    getTitleContent: () => 'Комментариев',
    getRowContent: (field, row) => (
      <CustomTypography className="flex justify-center">{field}</CustomTypography>
    ),
  },
  {
    key: 'subscribes',
    getTitleContent: () => 'Подписчиков',
    getRowContent: (field, row) => (
      <CustomTypography className="flex justify-center">{field}</CustomTypography>
    ),
  },
  {
    key: 'subscribers',
    getTitleContent: () => 'Подписок',
    getRowContent: (field, row) => (
      <CustomTypography className="flex justify-center">{field}</CustomTypography>
    ),
  },
];

const AdminUsersPage: React.FC = () => {
  return (
    <PageableTable
      columns={columns}
      data={data}
    />
  );
};

export default AdminUsersPage;
