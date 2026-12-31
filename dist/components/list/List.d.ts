import { default as React, CSSProperties } from 'react';
import { Component } from '../../types';
import { View } from '..';
type Children = React.ReactElement<{
    draggable: boolean;
    style: CSSProperties;
    border: false | "top";
}> | Children[];
export default function List({ children, ...props }: Component<{
    children: Children;
}, typeof View<"div">>): React.JSX.Element;
export {};
