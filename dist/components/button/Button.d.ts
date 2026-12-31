import { Component } from '../../types';
import { View, Icon } from '..';
export default function Button({ ref, pill, icon, rightIcon, primary, hover, fillColor, active, selected, bold, clickable, className, children, ...props }: Component<{
    pill?: boolean;
    icon?: React.ComponentProps<typeof Icon>["icon"];
    rightIcon?: React.ComponentProps<typeof Icon>["icon"];
    primary?: boolean;
    hover?: boolean;
    fillColor?: React.ComponentProps<typeof View>["fillColor"];
    active?: boolean;
    selected?: boolean;
    bold?: boolean;
}, typeof View<"button">>): import('react').JSX.Element;
