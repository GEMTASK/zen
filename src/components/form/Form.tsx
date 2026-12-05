import React, { createContext, useContext } from "react";

import type { Component } from "../../types";

import { View } from "..";

type FieldValue = string | number | null | undefined;

type FormContext = {
  fields: Record<string, FieldValue>;
  placeholders?: Record<string, string>;
  onFieldChange?: (name: string, value: FieldValue) => void;
};

function FormField({
  name,
  children,
}: {
  name: string;
  children: React.ReactElement<{
    value: FieldValue;
    placeholder: string;
    onValueChange: (value: FieldValue) => void;
  }>;
}) {
  const { fields, placeholders, onFieldChange } = useContext(FormContext);

  const handleValueChange = (value: FieldValue) => {
    onFieldChange?.(name, value);
  };

  const onlyChild = React.Children.only(children);

  return (
    React.isValidElement(onlyChild) &&
    React.cloneElement(onlyChild, {
      value: fields[name],
      placeholder: placeholders?.[name] ?? onlyChild.props.placeholder,
      onValueChange: handleValueChange,
    })
  );
}

FormField.withComponent =
  <TProps extends object>(Component: React.ComponentType<TProps>) =>
  ({
    name,
    ...props
  }: {
    name: string;
  } & TProps) => {
    return (
      <Form.Field name={name}>
        <Component name={name} {...(props as TProps)} />
      </Form.Field>
    );
  };

//
//
//

const FormContext = createContext<FormContext>({
  fields: {},
  placeholders: {},
  onFieldChange: () => undefined,
});

export default function Form({
  fields,
  placeholders,
  children,
  onFieldChange,
  ...props
}: Component<
  {
    fields: Record<string, FieldValue>;
    placeholders?: Record<string, string>;
    onFieldChange?: (name: string, value: FieldValue) => void;
  },
  typeof View<"form">
>) {
  const formContextValue = {
    fields,
    placeholders,
    onFieldChange,
  };

  return (
    <FormContext value={formContextValue}>
      <View as="form" {...props}>
        {children}
      </View>
    </FormContext>
  );
}

Form.Field = FormField;
