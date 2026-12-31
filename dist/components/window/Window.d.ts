import { Component } from '../../types';
import { View } from '..';
export default function Window({ id, title, position, size, minimumSize, order, children, onFocus, onInitialLayout, onDimensionsChange, onRequestClose, }: Component<{
    id: string;
    title: string;
    position?: {
        x: number;
        y: number;
    };
    size?: {
        width?: number;
        height?: number;
    };
    minimumSize?: {
        width?: number;
        height?: number;
    };
    order: number;
    onFocus?: (id: string) => void;
    onInitialLayout?: (id: string, initialSize: {
        width: number;
        height: number;
    }, minimumSize: {
        width: number;
        height: number;
    }) => void;
    onDimensionsChange?: (id: string, position: {
        x: number;
        y: number;
    }, size: {
        width: number;
        height: number;
    }) => void;
    onRequestClose?: (id: string) => void;
}, typeof View<"div">>): import('react').JSX.Element;
