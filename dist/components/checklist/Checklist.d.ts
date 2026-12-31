import { Component } from '../../types';
import { View } from '..';
type ChecklistItem = {
    id: string;
    checkboxValue: boolean;
    inputValue: string;
};
declare function ChecklistItem({ id, checkboxValue, inputValue, onCheckboxValueChange, onInputValueChange, }: Component<{
    id: string;
    checkboxValue: boolean;
    inputValue: string;
    onCheckboxValueChange: (id: string, value: boolean) => void;
    onInputValueChange: (id: string, value: string) => void;
}, typeof View<"div">>): import('react').JSX.Element;
export default function Checklist({ items, onValueChange, ...props }: Component<{
    items: ChecklistItem[];
    onValueChange?: (items: ChecklistItem[]) => void;
}, typeof View<"div">>): import('react').JSX.Element;
export {};
