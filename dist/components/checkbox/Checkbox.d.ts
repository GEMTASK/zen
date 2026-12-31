import { Component } from '../../types';
import { View } from '..';
export default function Checkbox({ label, value, onValueChange, ...props }: Component<{
    value: boolean;
    label?: string;
    onValueChange?: (value: boolean) => void;
}, typeof View<"input">>): import('react').JSX.Element;
