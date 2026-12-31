import { default as React } from 'react';
import { Component, FontSize } from '../../types';
import { default as View } from '../view';
export default function Text<TDelegate extends React.ElementType = "div">({ as: Component, light, caps, textColor, textAlign, fontSize, fontWeight, className, children, ...props }: Component<{
    as?: TDelegate | "div";
    light?: boolean;
    caps?: boolean;
    textColor?: false | "$primary" | "$content";
    textAlign?: "left" | "center" | "right";
    fontSize?: FontSize;
    fontWeight?: false | "500" | "600" | "700";
    children: React.ReactNode;
}, typeof View<TDelegate>>): React.JSX.Element;
