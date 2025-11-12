import { useSearchParams } from 'react-router-dom';

type ReturnValue<T> = {
  getAllValuesForParam: <Value>(field: keyof T) => Value[];
  getValueForParam: <Value>(field: keyof T) => Value;
};

const useAppSearchParams = <T>(value = window.location.search): ReturnValue<T> => {
  const [params] = useSearchParams(value);

  const getAllValuesForParam = <Value>(field: keyof T): Value[] => {
    const paramsFromUrl = params.getAll(field as string);
    return paramsFromUrl as Value[];
  };

  const getValueForParam = <Value>(field: keyof T): Value => {
    return params.get(field as string) as Value;
  };

  return { getAllValuesForParam, getValueForParam };
};

export { useAppSearchParams };
