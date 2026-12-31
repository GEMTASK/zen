import { default as React } from 'react';
import { Component } from '../../types';
import { Popover, Button } from '..';
declare function MenuLabel({ label }: {
    label: string;
}): React.JSX.Element;
declare function MenuDivider(): React.JSX.Element;
declare function MenuItem({ title, value, children, onClick, _onSelect, style, ...props }: Component<{
    title: string;
    value?: string | number | null | undefined;
    _onSelect?: (value: string | number | null | undefined) => void;
}, typeof Button>): React.JSX.Element;
declare function Menu({ items, children, onItemSelect, ...props }: Component<{
    items: React.ReactElement<{
        _onSelect?: (value: string | number | null | undefined) => void;
    }>[];
    onItemSelect?: (value: string | number | null | undefined) => void;
}, typeof Popover, "isVisible" | "content">): React.JSX.Element;
declare namespace Menu {
    var Item: typeof MenuItem;
    var Label: typeof MenuLabel;
    var Divider: typeof MenuDivider;
}
export default Menu;
