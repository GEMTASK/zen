import { Component } from '../../types';
import { View } from '..';
export default function Input({ value, label, flush, onValueChange, ...props }: Component<{
    value?: string;
    label?: string;
    flush?: boolean;
    onValueChange?: (value: string) => void;
}, typeof View<"input">>): import('react').JSX.Element;
