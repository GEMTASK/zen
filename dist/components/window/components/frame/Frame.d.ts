import { Component } from '../../../../types';
import { View } from '../../..';
export default function Frame({ onResizeBegin, onResizeUpdate, onResizeEnd, ...props }: Component<{
    onResizeBegin: () => void;
    onResizeUpdate: (deltaX: number, deltaY: number, deltaWidth: number, deltaHeight: number) => void;
    onResizeEnd: () => void;
}, typeof View<"div">>): import('react').JSX.Element;
