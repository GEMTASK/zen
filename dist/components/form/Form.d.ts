import { default as React } from 'react';
import { Component } from '../../types';
import { View } from '..';
type FieldValue = string | number | null | undefined;
declare function FormField({ name, children, }: {
    name: string;
    children: React.ReactElement<{
        value: FieldValue;
        placeholder: string;
        onValueChange: (value: FieldValue) => void;
    }>;
}): false | React.ReactElement<{
    value: FieldValue;
    placeholder: string;
    onValueChange: (value: FieldValue) => void;
}, string | React.JSXElementConstructor<any>>;
declare namespace FormField {
    var withComponent: <TProps extends object>(Component: React.ComponentType<TProps>) => ({ name, ...props }: {
        name: string;
    } & TProps) => React.JSX.Element;
}
declare function Form({ fields, placeholders, children, onFieldChange, ...props }: Component<{
    fields: Record<string, FieldValue>;
    placeholders?: Record<string, string>;
    onFieldChange?: (name: string, value: FieldValue) => void;
}, typeof View<"form">>): React.JSX.Element;
declare namespace Form {
    var Field: typeof FormField;
}
export default Form;
