import React, { useState } from 'react';

import { uniqueID } from '@utils/common';

type Tag = {
  id: string;
  label: string;
};

type Props = React.RefAttributes<HTMLInputElement> & {
  className?: string;
  placeholder?: string;
  initialValue?: Tag[];
  err?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange: (...event: any[]) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any[];
};

const SPACE = ' ';

export const CustomTagInput: React.FC<Props> = ({
  className,
  placeholder,
  initialValue = [],
  err,
  onChange,
  value,
  ...props
}) => {
  const [tags, setTags] = useState<Tag[]>(initialValue);
  const [isFocus, setIsFocus] = useState(false);

  const createNewTag = (id: string, label: string): Tag => ({
    id: id,
    label,
  });

  const isIncluds = (label: string) =>
    tags.find((tag) => tag.label.toLocaleLowerCase().includes(label.trim().toLocaleLowerCase()));

  const addTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.stopPropagation();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let label = (e as any).target.value as string;

    if (e.key !== SPACE || isIncluds(label)) return;

    if (!label.trim()) {
      return;
    } else {
      const tagId = uniqueID<Tag>(tags);
      const newTag = createNewTag(tagId as string, label);

      const newTags = [...tags, newTag];
      setTags(newTags);
      onChange(newTags);

      label = '';
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (e as any).target.value = null;
  };

  const onDeleteTag = (id: string) => {
    return () => {
      const newTags = tags.filter((tag) => tag.id !== id);
      setTags(newTags);
      onChange(newTags);
    };
  };

  const onBlur = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    const value = e.target.value;
    if (value) {
      e.target.value = '';
    }
  };

  return (
    <div
      className={`flex border border-blue-gray-200 min-h-[44px] flex-wrap p-[10px] rounded-md text-blue-gray-700 font-sans font-normal disabled:bg-blue-gray-50 disabled:border-0 transition-all focus:border-2 text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200
      } ${
        isFocus && !err
          ? '!border-blue-500 border-2'
          : isFocus && err
          ? '!text-red-500 !border-red-500 !focus:border-red-500 border-2'
          : ''
      } ${err ? '!text-red-500 !border-red-500' : ''}  `}
    >
      {tags.length > 0 && (
        <div className="flex gap-[10px] mr-[20px] flex-wrap">
          {tags.map((tag) => (
            <div
              className="tag-item"
              key={tag.id}
            >
              <span className="text">{tag.label}</span>
              <span
                className="ml-[5px] cursor-pointer"
                onClick={onDeleteTag(tag.id)}
              >
                &times;
              </span>
            </div>
          ))}
        </div>
      )}

      <input
        {...props}
        type="text"
        className={`outline outline-0 ${className}`}
        placeholder={placeholder}
        onKeyDown={addTag}
        onBlur={(e) => {
          setIsFocus(false);
          onBlur(e);
        }}
        onFocus={() => setIsFocus(true)}
      />
    </div>
  );
};

export type { Props as CustomTagInputProps };
