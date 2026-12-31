import { default as React } from 'react';
import { Component } from '../../types';
import { View } from '..';
export default function Modal({ title, actions, children, onRequestClose, ...props }: Component<{
    title: string;
    actions?: React.ReactElement<{
        onClick?: (event: React.PointerEvent) => void;
    }>[];
    onRequestClose?: () => void;
}, typeof View<"dialog">>): React.JSX.Element;
