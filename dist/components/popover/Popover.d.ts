import { default as React } from 'react';
import { Component } from '../../types';
import { View } from '..';
export default function Popover({ isVisible, content, contentOffset, tooltip, children, onVisibilityChange, ...props }: Component<{
    isVisible: boolean;
    content: React.ReactNode;
    contentOffset?: number;
    children: React.ReactElement<{
        ref: React.RefObject<HTMLDivElement | null>;
        clickable: boolean;
        tooltip: React.ReactNode;
        active: boolean;
        onBlur: React.FocusEventHandler;
        onClick: React.MouseEventHandler;
    }>;
    onVisibilityChange?: (isVisible: boolean) => void;
}, typeof View<"div">>): React.JSX.Element;
