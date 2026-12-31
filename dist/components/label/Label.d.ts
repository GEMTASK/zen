import { Component } from '../../types';
import { View } from '..';
export default function Label({ label, children, ...props }: Component<{
    label?: string;
}, typeof View<"div">>): import('react').JSX.Element;
