import { Component } from '../../types';
import { Menu } from '..';
type OptionValue<TValue> = string | null | {
    icon?: React.ComponentProps<typeof Menu.Item>["icon"];
    label: React.ComponentProps<typeof Menu.Item>["title"];
    value: TValue;
};
type OptionValueArray<TValue> = OptionValue<TValue> | OptionValue<TValue>[];
export default function Select<TValue extends string | number | null | undefined>({ value, options, clickable, onValueChange, ...props }: Component<{
    value: TValue;
    options: OptionValueArray<TValue>[];
    onValueChange?: (value: string | number | null | undefined) => void;
}, typeof Menu, "items" | "children">): import('react').JSX.Element;
export {};
