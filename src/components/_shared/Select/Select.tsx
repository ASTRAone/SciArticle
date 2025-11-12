import React from 'react';
import { useTranslation } from 'react-i18next';

import { Select, Option, SelectProps, SelectOptionProps } from '@material-tailwind/react';

export type SelectOption = Partial<SelectOptionProps>;

type Props = Partial<SelectProps> &
  React.RefAttributes<HTMLDivElement> & {
    options: SelectOption[];
    classNameSelected?: string;
    classNameSelect?: string;
    classNameOptions?: string;
    placeholder?: string;
  };

export const CustomSelect: React.FC<Props> = ({
  value,
  onChange,
  options,
  className,
  classNameSelect,
  classNameSelected,
  classNameOptions,
  placeholder,
  ...rest
}) => {
  const { t } = useTranslation();
  return (
    <div className={className}>
      <Select
        {...rest}
        placeholder={placeholder}
        className={classNameSelect}
        value={value}
        onChange={onChange}
        selected={(element) =>
          element &&
          React.cloneElement(element, {
            disabled: true,
            className: `flex items-center opacity-100 px-0 gap-2 pointer-events-none  ${classNameSelected}`,
          })
        }
      >
        {options.map(({ value, content, children, ...rest }) => (
          <Option
            {...rest}
            key={value}
            value={value}
            content={t(content as string)}
            className={classNameOptions}
          >
            {children}
            {content}
          </Option>
        ))}
      </Select>
    </div>
  );
};
