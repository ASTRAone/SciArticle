import React from 'react';

import { Column } from '@utils/table';

import { CustomCard } from '@components/_shared/Card';
import { CustomTypography } from '@components/_shared/Typography';

type Props<T> = {
  columns: Column<T>[];
  data: T[];
};

export const PageableTable = <T,>({ columns, data }: Props<T>): React.ReactElement => {
  return (
    <CustomCard className="bg-white">
      <table className="w-full min-w-max table-auto text-center">
        <thead>
          <tr>
            {columns.map((item) => (
              <th
                key="key"
                className="border-b border-blue-gray-100 bg-[#D5E6FB] p-4"
              >
                <CustomTypography
                  variant="small"
                  color="blue-gray"
                  className="font-normal leading-none opacity-70"
                >
                  {item.getTitleContent?.()}
                </CustomTypography>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((rowItem, rowIndex: number) => {
            const isLast = rowIndex === columns.length - 1;
            const classes = isLast ? 'p-4' : 'p-4 border-b border-blue-gray-50';
            return (
              <tr key={rowIndex}>
                {columns.map((column, columnIndex) => (
                  <td
                    key={`${columnIndex}_${rowIndex}`}
                    align={column.align ?? 'left'}
                    className={classes}
                  >
                    {column.getRowContent(
                      (column.key != null ? rowItem[column.key] : null) as T[keyof T] & null,
                      rowItem,
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </CustomCard>
  );
};
