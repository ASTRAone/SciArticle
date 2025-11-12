import {
  ComponentPropsWithRef,
  ForwardedRef,
  forwardRef,
  PropsWithChildren,
  useEffect,
} from 'react';
import {
  DefaultValues,
  FieldValues,
  FormProvider,
  Path,
  useForm,
  UseFormReturn,
} from 'react-hook-form';

import { ApiValidationError } from '@src/types/Error';

type FormProps<T extends FieldValues> = {
  apiErrors?: ApiValidationError[];
  onSubmit: (values: T) => void;
  defaultValues?: DefaultValues<T>;
  formControls?: UseFormReturn<T>;
};
type Props<T extends FieldValues> = Omit<ComponentPropsWithRef<'form'>, keyof FormProps<T>> &
  PropsWithChildren<FormProps<T>>;

const FormInner = <T extends FieldValues>(props: Props<T>, ref?: ForwardedRef<HTMLFormElement>) => {
  const { onSubmit, children, defaultValues, formControls, ...restProps } = props;
  const methods = formControls ?? useForm<T>({ defaultValues, mode: 'onBlur' });

  useEffect(() => {
    if (props.apiErrors?.length) {
      props.apiErrors.forEach(({ field, message }) => {
        methods.setError(field as Path<T>, { message });
      });
    }
  }, [props.apiErrors]);

  return (
    <FormProvider {...methods}>
      <form
        {...restProps}
        onSubmit={methods.handleSubmit(onSubmit)}
        ref={ref}
      >
        {children}
      </form>
    </FormProvider>
  );
};

const Form = forwardRef(FormInner) as <T extends FieldValues>(
  props: Props<T> & { ref?: ForwardedRef<HTMLFormElement> },
) => ReturnType<typeof FormInner>;

export { Form };
